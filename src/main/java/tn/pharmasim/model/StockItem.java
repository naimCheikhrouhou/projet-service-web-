package tn.pharmasim.model;

import org.bson.codecs.pojo.annotations.BsonProperty;

import com.fasterxml.jackson.annotation.JsonProperty;

public class StockItem {

    @BsonProperty("medicine_id")
    @JsonProperty("medicine_id")
    private String medicineId;
    private int quantity;

    public String getMedicineId() { return medicineId; }
    public void setMedicineId(String medicineId) { this.medicineId = medicineId; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
}