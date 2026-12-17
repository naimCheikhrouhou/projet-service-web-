package tn.pharmasim.repository;

import static com.mongodb.client.model.Filters.eq;

import java.util.List;
import java.util.regex.Pattern;

import com.mongodb.client.model.Filters;

import tn.pharmasim.model.Pharmacy;

public class PharmacyRepository extends BaseRepository<Pharmacy> {

    public PharmacyRepository() {
        super("pharmacies", Pharmacy.class);
    }

    public List<Pharmacy> findByCity(String city) {
        return find(Filters.regex("city", "^" + Pattern.quote(city) + "$", "i"));
    }

    public long countByMedicine(String medicineId) {
        return collection.countDocuments(eq("medicines_stock.medicine_id", medicineId));
    }
}
