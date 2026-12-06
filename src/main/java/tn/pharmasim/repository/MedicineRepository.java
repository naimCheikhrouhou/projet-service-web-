package tn.pharmasim.repository;

import java.util.List;
import java.util.regex.Pattern;

import com.mongodb.client.model.Filters;

import tn.pharmasim.model.Medicine;

public class MedicineRepository extends BaseRepository<Medicine> {

    public MedicineRepository() {
        super("medicines", Medicine.class);
    }

    public List<Medicine> findByCategory(String category) {
        return find(Filters.regex("category", "^" + Pattern.quote(category) + "$", "i"));
    }
}