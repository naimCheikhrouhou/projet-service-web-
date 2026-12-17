package tn.pharmasim.service;

import static tn.pharmasim.util.Validation.isBlank;
import static tn.pharmasim.util.Validation.require;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import com.mongodb.MongoWriteException;

import tn.pharmasim.exception.ApiException;
import tn.pharmasim.exception.ErrorCode;
import tn.pharmasim.model.Pharmacy;
import tn.pharmasim.model.StockItem;
import tn.pharmasim.repository.MedicineRepository;
import tn.pharmasim.repository.PharmacyRepository;
import tn.pharmasim.repository.SaleRepository;
import tn.pharmasim.util.IdGenerator;
import tn.pharmasim.util.MongoErrors;

public class PharmacyService {

    private final PharmacyRepository repo = new PharmacyRepository();
    private final MedicineRepository medicineRepo = new MedicineRepository();
    private final SaleRepository saleRepo = new SaleRepository();

    public List<Pharmacy> findAll(String city) {
        return isBlank(city) ? repo.findAll() : repo.findByCity(city);
    }

    public Pharmacy findById(String id) {
        return repo.findById(id).orElseThrow(() ->
                new ApiException(ErrorCode.PHARMACY_NOT_FOUND, "Pharmacie introuvable : " + id));
    }

    public Pharmacy create(Pharmacy p) {
        validate(p);
        if (isBlank(p.getId())) {
            p.setId(IdGenerator.next("P"));
        } else if (repo.existsById(p.getId())) {
            throw new ApiException(ErrorCode.DUPLICATE_ID, "Identifiant déjà utilisé : " + p.getId());
        }
        try {
            repo.insert(p);
        } catch (MongoWriteException e) {
            MongoErrors.rethrow(e, ErrorCode.DUPLICATE_ID);
        }
        return p;
    }

    public Pharmacy update(String id, Pharmacy p) {
        validate(p);
        p.setId(id);
        if (!repo.replace(id, p)) {
            throw new ApiException(ErrorCode.PHARMACY_NOT_FOUND, "Pharmacie introuvable : " + id);
        }
        return p;
    }

    public void delete(String id) {
        findById(id);
        if (saleRepo.countByPharmacy(id) > 0) {
            throw new ApiException(ErrorCode.HAS_DEPENDENCIES,
                    "Suppression impossible : la pharmacie " + id + " a des ventes");
        }
        repo.delete(id);
    }

    private void validate(Pharmacy p) {
        require(p != null, "Corps de la requête manquant");
        require(!isBlank(p.getName()), "name est obligatoire");
        require(!isBlank(p.getAddress()), "address est obligatoire");
        require(!isBlank(p.getCity()), "city est obligatoire");
        require(p.getPhone() != null && p.getPhone().matches("\\d{8,15}"),
                "phone doit contenir de 8 à 15 chiffres");
        if (p.getMedicinesStock() == null) {
            p.setMedicinesStock(new ArrayList<>());
        }
        Set<String> seen = new HashSet<>();
        for (StockItem s : p.getMedicinesStock()) {
            require(s != null && !isBlank(s.getMedicineId()),
                    "medicine_id est obligatoire dans medicines_stock");
            require(s.getQuantity() >= 0, "quantity doit être >= 0");
            require(seen.add(s.getMedicineId()),
                    "medicine_id en double dans medicines_stock : " + s.getMedicineId());
            if (!medicineRepo.existsById(s.getMedicineId())) {
                throw new ApiException(ErrorCode.INVALID_REFERENCE,
                        "Médicament inexistant dans le stock : " + s.getMedicineId());
            }
        }
    }
}
