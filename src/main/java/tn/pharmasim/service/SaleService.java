package tn.pharmasim.service;

import static com.mongodb.client.model.Filters.and;
import static com.mongodb.client.model.Filters.elemMatch;
import static com.mongodb.client.model.Filters.eq;
import static com.mongodb.client.model.Filters.gte;
import static com.mongodb.client.model.Updates.inc;
import static com.mongodb.client.model.Updates.push;
import static tn.pharmasim.util.Validation.isBlank;
import static tn.pharmasim.util.Validation.require;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.bson.Document;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.mongodb.MongoException;
import com.mongodb.ReadConcern;
import com.mongodb.TransactionOptions;
import com.mongodb.WriteConcern;
import com.mongodb.client.ClientSession;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.result.UpdateResult;

import tn.pharmasim.config.MongoConfig;
import tn.pharmasim.exception.ApiException;
import tn.pharmasim.exception.ErrorCode;
import tn.pharmasim.model.Medicine;
import tn.pharmasim.model.Pharmacy;
import tn.pharmasim.model.Sale;
import tn.pharmasim.model.SaleItem;
import tn.pharmasim.model.StockItem;
import tn.pharmasim.repository.CustomerRepository;
import tn.pharmasim.repository.MedicineRepository;
import tn.pharmasim.repository.PharmacyRepository;
import tn.pharmasim.repository.SaleRepository;
import tn.pharmasim.util.IdGenerator;

public class SaleService {

    private static final Logger LOG = LoggerFactory.getLogger(SaleService.class);
    private static final Set<String> PAYMENT_METHODS = Set.of("cash", "card", "insurance");
    private static final TransactionOptions TX_OPTIONS = TransactionOptions.builder()
            .readConcern(ReadConcern.SNAPSHOT)
            .writeConcern(WriteConcern.MAJORITY)
            .build();

    private final SaleRepository saleRepo = new SaleRepository();
    private final CustomerRepository customerRepo = new CustomerRepository();
    private final PharmacyRepository pharmacyRepo = new PharmacyRepository();
    private final MedicineRepository medicineRepo = new MedicineRepository();

    // ---------- Lecture ----------

    public List<Sale> findAll(String customerId, String pharmacyId) {
        return saleRepo.findFiltered(customerId, pharmacyId);
    }

    public Sale findById(String id) {
        return saleRepo.findById(id).orElseThrow(() ->
                new ApiException(ErrorCode.SALE_NOT_FOUND, "Vente introuvable : " + id));
    }

    // ---------- Transaction 1 : création d'une vente ----------

    public Sale create(Sale request) {
        validate(request);
        try (ClientSession session = MongoConfig.client().startSession()) {
            return session.withTransaction(() -> processSale(session, request), TX_OPTIONS);
        } catch (MongoException e) {
            LOG.error("Transaction de vente échouée", e);
            throw new ApiException(ErrorCode.TRANSACTION_FAILED, "La transaction a échoué : " + e.getMessage());
        }
    }

    private Sale processSale(ClientSession session, Sale request) {
        if (customerRepo.findById(session, request.getCustomerId()).isEmpty()) {
            throw new ApiException(ErrorCode.INVALID_REFERENCE, "Client inexistant : " + request.getCustomerId());
        }
        if (pharmacyRepo.findById(session, request.getPharmacyId()).isEmpty()) {
            throw new ApiException(ErrorCode.INVALID_REFERENCE, "Pharmacie inexistante : " + request.getPharmacyId());
        }

        BigDecimal total = BigDecimal.ZERO;
        List<SaleItem> lines = new ArrayList<>();

        for (SaleItem requested : request.getItems()) {
            String medicineId = requested.getMedicineId();
            Medicine medicine = medicineRepo.findById(session, medicineId).orElseThrow(() ->
                    new ApiException(ErrorCode.INVALID_REFERENCE, "Médicament inexistant : " + medicineId));

            if (medicine.isRequiresPrescription() && isBlank(request.getPrescriptionId())) {
                throw new ApiException(ErrorCode.PRESCRIPTION_REQUIRED,
                        "Ordonnance obligatoire (prescription_id) pour : " + medicine.getName());
            }

            decrementStock(session, request.getPharmacyId(), medicineId, requested.getQuantity());

            SaleItem line = new SaleItem();
            line.setMedicineId(medicineId);
            line.setQuantity(requested.getQuantity());
            line.setUnitPrice(medicine.getPrice());
            lines.add(line);

            total = total.add(BigDecimal.valueOf(medicine.getPrice())
                    .multiply(BigDecimal.valueOf(requested.getQuantity())));
        }

        Sale sale = new Sale();
        sale.setId(IdGenerator.next("S"));
        sale.setCustomerId(request.getCustomerId());
        sale.setPharmacyId(request.getPharmacyId());
        sale.setDate(new Date());
        sale.setItems(lines);
        sale.setTotal(total.setScale(2, RoundingMode.HALF_UP).doubleValue());
        sale.setPaymentMethod(request.getPaymentMethod());
        sale.setPrescriptionId(request.getPrescriptionId());

        saleRepo.insert(session, sale);
        return sale;
    }

    /** Décrément atomique : la condition quantity >= qty est vérifiée par MongoDB lui-même. */
    private void decrementStock(ClientSession session, String pharmacyId, String medicineId, int qty) {
        MongoCollection<Pharmacy> col = pharmacyRepo.collection();
        UpdateResult result = col.updateOne(session,
                and(eq("_id", pharmacyId),
                    elemMatch("medicines_stock", and(eq("medicine_id", medicineId), gte("quantity", qty)))),
                inc("medicines_stock.$.quantity", -qty));

        if (result.getModifiedCount() == 0) {
            Pharmacy pharmacy = pharmacyRepo.findById(session, pharmacyId).orElseThrow(() ->
                    new ApiException(ErrorCode.INVALID_REFERENCE, "Pharmacie inexistante : " + pharmacyId));
            StockItem stock = pharmacy.getMedicinesStock().stream()
                    .filter(s -> medicineId.equals(s.getMedicineId()))
                    .findFirst().orElse(null);
            if (stock == null) {
                throw new ApiException(ErrorCode.MEDICINE_NOT_IN_STOCK,
                        "Le médicament " + medicineId + " n'est pas en stock à la pharmacie " + pharmacyId);
            }
            throw new ApiException(ErrorCode.INSUFFICIENT_STOCK,
                    "Stock insuffisant pour " + medicineId + " : demandé " + qty
                            + ", disponible " + stock.getQuantity());
        }
    }

    // ---------- Modification ----------

    public Sale updatePaymentMethod(String id, String method) {
        require(method != null && PAYMENT_METHODS.contains(method),
                "payment_method doit être parmi " + PAYMENT_METHODS);
        if (!saleRepo.updatePaymentMethod(id, method)) {
            throw new ApiException(ErrorCode.SALE_NOT_FOUND, "Vente introuvable : " + id);
        }
        return findById(id);
    }

    // ---------- Transaction 2 : annulation (restitution du stock) ----------

    public void cancel(String id) {
        try (ClientSession session = MongoConfig.client().startSession()) {
            session.withTransaction(() -> {
                Sale sale = saleRepo.findById(session, id).orElseThrow(() ->
                        new ApiException(ErrorCode.SALE_NOT_FOUND, "Vente introuvable : " + id));
                for (SaleItem item : sale.getItems()) {
                    restoreStock(session, sale.getPharmacyId(), item);
                }
                saleRepo.delete(session, id);
                return null;
            }, TX_OPTIONS);
        } catch (MongoException e) {
            LOG.error("Transaction d'annulation échouée", e);
            throw new ApiException(ErrorCode.TRANSACTION_FAILED, "La transaction a échoué : " + e.getMessage());
        }
    }

    private void restoreStock(ClientSession session, String pharmacyId, SaleItem item) {
        MongoCollection<Pharmacy> col = pharmacyRepo.collection();
        UpdateResult result = col.updateOne(session,
                and(eq("_id", pharmacyId), eq("medicines_stock.medicine_id", item.getMedicineId())),
                inc("medicines_stock.$.quantity", item.getQuantity()));
        if (result.getMatchedCount() == 0) {
            // la ligne de stock a disparu entre-temps : on la recrée (sans effet si la pharmacie n'existe plus)
            col.updateOne(session, eq("_id", pharmacyId),
                    push("medicines_stock", new Document("medicine_id", item.getMedicineId())
                            .append("quantity", item.getQuantity())));
        }
    }

    // ---------- Validation ----------

    private void validate(Sale s) {
        require(s != null, "Corps de la requête manquant");
        require(!isBlank(s.getCustomerId()), "customer_id est obligatoire");
        require(!isBlank(s.getPharmacyId()), "pharmacy_id est obligatoire");
        require(s.getPaymentMethod() != null && PAYMENT_METHODS.contains(s.getPaymentMethod()),
                "payment_method doit être parmi " + PAYMENT_METHODS);
        require(s.getItems() != null && !s.getItems().isEmpty(), "items ne peut pas être vide");
        Set<String> seen = new HashSet<>();
        for (SaleItem item : s.getItems()) {
            require(item != null && !isBlank(item.getMedicineId()), "medicine_id est obligatoire dans items");
            require(item.getQuantity() > 0, "quantity doit être supérieur à 0");
            require(seen.add(item.getMedicineId()), "medicine_id en double dans items : " + item.getMedicineId());
        }
    }
}
