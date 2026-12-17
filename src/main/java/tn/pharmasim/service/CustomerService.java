package tn.pharmasim.service;

import static tn.pharmasim.util.Validation.isBlank;
import static tn.pharmasim.util.Validation.require;

import java.util.ArrayList;
import java.util.List;

import com.mongodb.MongoWriteException;

import tn.pharmasim.exception.ApiException;
import tn.pharmasim.exception.ErrorCode;
import tn.pharmasim.model.Customer;
import tn.pharmasim.repository.CustomerRepository;
import tn.pharmasim.repository.SaleRepository;
import tn.pharmasim.util.IdGenerator;
import tn.pharmasim.util.MongoErrors;

public class CustomerService {

    private final CustomerRepository repo = new CustomerRepository();
    private final SaleRepository saleRepo = new SaleRepository();

    public List<Customer> findAll() {
        return repo.findAll();
    }

    public Customer findById(String id) {
        return repo.findById(id).orElseThrow(() ->
                new ApiException(ErrorCode.CUSTOMER_NOT_FOUND, "Client introuvable : " + id));
    }

    public Customer create(Customer c) {
        validate(c);
        if (isBlank(c.getId())) {
            c.setId(IdGenerator.next("C"));
        } else if (repo.existsById(c.getId())) {
            throw new ApiException(ErrorCode.DUPLICATE_ID, "Identifiant déjà utilisé : " + c.getId());
        }
        try {
            repo.insert(c);
        } catch (MongoWriteException e) {
            MongoErrors.rethrow(e, ErrorCode.DUPLICATE_CIN);
        }
        return c;
    }

    public Customer update(String id, Customer c) {
        validate(c);
        c.setId(id);
        boolean found = false;
        try {
            found = repo.replace(id, c);
        } catch (MongoWriteException e) {
            MongoErrors.rethrow(e, ErrorCode.DUPLICATE_CIN);
        }
        if (!found) {
            throw new ApiException(ErrorCode.CUSTOMER_NOT_FOUND, "Client introuvable : " + id);
        }
        return c;
    }

    public void delete(String id) {
        findById(id);   // 404 si le client n'existe pas
        if (saleRepo.countByCustomer(id) > 0) {
            throw new ApiException(ErrorCode.HAS_DEPENDENCIES,
                    "Suppression impossible : le client " + id + " a des ventes");
        }
        repo.delete(id);
    }

    private void validate(Customer c) {
        require(c != null, "Corps de la requête manquant");
        require(!isBlank(c.getName()), "name est obligatoire");
        require(c.getCin() != null && c.getCin().matches("\\d{8}"), "cin doit contenir 8 chiffres");
        require(c.getPhone() != null && c.getPhone().matches("\\d{8,15}"),
                "phone doit contenir de 8 à 15 chiffres");
        if (c.getChronicDiseases() == null) {
            c.setChronicDiseases(new ArrayList<>());
        }
    }
}
