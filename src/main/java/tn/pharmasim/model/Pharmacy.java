package tn.pharmasim.model;

import java.util.ArrayList;
import java.util.List;

import org.bson.codecs.pojo.annotations.BsonId;
import org.bson.codecs.pojo.annotations.BsonProperty;

import com.fasterxml.jackson.annotation.JsonProperty;

public class Pharmacy {

    @BsonId
    private String id;
    private String name;
    private String address;
    private String city;
    private String phone;
    @BsonProperty("medicines_stock")
    @JsonProperty("medicines_stock")
    private List<StockItem> medicinesStock = new ArrayList<>();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public List<StockItem> getMedicinesStock() { return medicinesStock; }
    public void setMedicinesStock(List<StockItem> medicinesStock) { this.medicinesStock = medicinesStock; }
}