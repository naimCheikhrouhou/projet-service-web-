package tn.pharmasim.repository;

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
}