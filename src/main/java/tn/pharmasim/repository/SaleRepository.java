package tn.pharmasim.repository;

import static com.mongodb.client.model.Filters.and;
import static com.mongodb.client.model.Filters.eq;
import static tn.pharmasim.util.Validation.isBlank;

import java.util.ArrayList;
import java.util.List;

import org.bson.Document;
import org.bson.conversions.Bson;

import com.mongodb.client.model.Sorts;
import com.mongodb.client.model.Updates;

import tn.pharmasim.model.Sale;

public class SaleRepository extends BaseRepository<Sale> {

    public SaleRepository() {
        super("sales", Sale.class);
    }

    public List<Sale> findFiltered(String customerId, String pharmacyId) {
        List<Bson> filters = new ArrayList<>();
        if (!isBlank(customerId)) filters.add(eq("customer_id", customerId));
        if (!isBlank(pharmacyId)) filters.add(eq("pharmacy_id", pharmacyId));
        Bson filter = filters.isEmpty() ? new Document() : and(filters);
        return collection.find(filter).sort(Sorts.descending("date")).into(new ArrayList<>());
    }

    public boolean updatePaymentMethod(String id, String method) {
        return collection.updateOne(eq("_id", id), Updates.set("payment_method", method)).getMatchedCount() > 0;
    }

    public long countByCustomer(String customerId) {
        return collection.countDocuments(eq("customer_id", customerId));
    }

    public long countByPharmacy(String pharmacyId) {
        return collection.countDocuments(eq("pharmacy_id", pharmacyId));
    }

    public long countByMedicine(String medicineId) {
        return collection.countDocuments(eq("items.medicine_id", medicineId));
    }
}
