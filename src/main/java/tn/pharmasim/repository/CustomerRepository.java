package tn.pharmasim.repository;

import tn.pharmasim.model.Customer;

public class CustomerRepository extends BaseRepository<Customer> {
    public CustomerRepository() {
        super("customers", Customer.class);
    }
}