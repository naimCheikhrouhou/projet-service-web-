package tn.pharmasim.model;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import org.bson.codecs.pojo.annotations.BsonId;
import org.bson.codecs.pojo.annotations.BsonProperty;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;

public class Sale {

    @BsonId
    private String id;
    @BsonProperty("customer_id")
    @JsonProperty("customer_id")
    private String customerId;
    @BsonProperty("pharmacy_id")
    @JsonProperty("pharmacy_id")
    private String pharmacyId;
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss'Z'", timezone = "UTC")
    private Date date;
    private List<SaleItem> items = new ArrayList<>();
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private double total;
    @BsonProperty("payment_method")
    @JsonProperty("payment_method")
    private String paymentMethod;
    @BsonProperty("prescription_id")
    @JsonProperty("prescription_id")
    private String prescriptionId;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getCustomerId() { return customerId; }
    public void setCustomerId(String customerId) { this.customerId = customerId; }
    public String getPharmacyId() { return pharmacyId; }
    public void setPharmacyId(String pharmacyId) { this.pharmacyId = pharmacyId; }
    public Date getDate() { return date; }
    public void setDate(Date date) { this.date = date; }
    public List<SaleItem> getItems() { return items; }
    public void setItems(List<SaleItem> items) { this.items = items; }
    public double getTotal() { return total; }
    public void setTotal(double total) { this.total = total; }
    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    public String getPrescriptionId() { return prescriptionId; }
    public void setPrescriptionId(String prescriptionId) { this.prescriptionId = prescriptionId; }
}
