package tn.pharmasim.model;

import org.bson.codecs.pojo.annotations.BsonProperty;

import com.fasterxml.jackson.annotation.JsonProperty;

public class SaleItem {

    @BsonProperty("medicine_id")
    @JsonProperty("medicine_id")
    private String medicineId;
    private int quantity;
    @BsonProperty("unit_price")
    @JsonProperty(value = "unit_price", access = JsonProperty.Access.READ_ONLY)
    private double unitPrice;

    public String getMedicineId() { return medicineId; }
    public void setMedicineId(String medicineId) { this.medicineId = medicineId; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public double getUnitPrice() { return unitPrice; }
    public void setUnitPrice(double unitPrice) { this.unitPrice = unitPrice; }
}
