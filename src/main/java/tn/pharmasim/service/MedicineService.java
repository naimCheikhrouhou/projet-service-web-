package tn.pharmasim.service;

import static tn.pharmasim.util.Validation.isBlank;
import static tn.pharmasim.util.Validation.require;

import java.util.List;
import java.util.Set;

import com.mongodb.MongoWriteException;

import tn.pharmasim.exception.ApiException;
import tn.pharmasim.exception.ErrorCode;
import tn.pharmasim.model.Medicine;
import tn.pharmasim.repository.MedicineRepository;
import tn.pharmasim.repository.PharmacyRepository;
import tn.pharmasim.repository.SaleRepository;
import tn.pharmasim.util.IdGenerator;
import tn.pharmasim.util.MongoErrors;

public class MedicineService {

    private static final Set<String> FORMS =
            Set.of("tablet", "capsule", "syrup", "inhaler", "injection", "cream", "drops", "other");

    private final MedicineRepository repo = new MedicineRepository();
    private final SaleRepository saleRepo = new SaleRepository();
    private final PharmacyRepository pharmacyRepo = new PharmacyRepository();

    public List<Medicine> findAll(String category) {
        return isBlank(category) ? repo.findAll() : repo.findByCategory(category);
    }

    public Medicine findById(String id) {
        return repo.findById(id).orElseThrow(() ->
                new ApiException(ErrorCode.MEDICINE_NOT_FOUND, "Médicament introuvable : " + id));
    }

    public Medicine create(Medicine m) {
        validate(m);
        if (isBlank(m.getId())) {
            m.setId(IdGenerator.next("M"));
        } else if (repo.existsById(m.getId())) {
            throw new ApiException(ErrorCode.DUPLICATE_ID, "Identifiant déjà utilisé : " + m.getId());
        }
        try {
            repo.insert(m);
        } catch (MongoWriteException e) {
            MongoErrors.rethrow(e, ErrorCode.DUPLICATE_BARCODE);
        }
        return m;
    }

    public Medicine update(String id, Medicine m) {
        validate(m);
        m.setId(id);
        boolean found = false;
        try {
            found = repo.replace(id, m);
        } catch (MongoWriteException e) {
            MongoErrors.rethrow(e, ErrorCode.DUPLICATE_BARCODE);
        }
        if (!found) {
            throw new ApiException(ErrorCode.MEDICINE_NOT_FOUND, "Médicament introuvable : " + id);
        }
        return m;
    }

    public void delete(String id) {
        findById(id);
        if (saleRepo.countByMedicine(id) > 0 || pharmacyRepo.countByMedicine(id) > 0) {
            throw new ApiException(ErrorCode.HAS_DEPENDENCIES,
                    "Suppression impossible : le médicament " + id + " est utilisé dans des ventes ou des stocks");
        }
        repo.delete(id);
    }

    private void validate(Medicine m) {
        require(m != null, "Corps de la requête manquant");
        require(!isBlank(m.getName()), "name est obligatoire");
        require(!isBlank(m.getCategory()), "category est obligatoire");
        require(m.getPrice() > 0, "price doit être supérieur à 0");
        require(m.getForm() != null && FORMS.contains(m.getForm()), "form doit être parmi " + FORMS);
        require(m.getBarcode() != null && m.getBarcode().matches("\\d{8,14}"),
                "barcode doit contenir de 8 à 14 chiffres");
        require(!isBlank(m.getLabId()), "lab_id est obligatoire");
    }
}
