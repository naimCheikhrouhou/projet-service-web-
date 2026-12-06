package tn.pharmasim.model;

import org.bson.codecs.pojo.annotations.BsonId;
import org.bson.codecs.pojo.annotations.BsonProperty;

import com.fasterxml.jackson.annotation.JsonProperty;

public class Medicine {

    @BsonId
    private String id;
    private String name;
    private String category;
    private double price;
    private String form;
    @BsonProperty("requires_prescription")
    @JsonProperty("requires_prescription")
    private boolean requiresPrescription;
    private String barcode;
    @BsonProperty("lab_id")
    @JsonProperty("lab_id")
    private String labId;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }
    public String getForm() { return form; }
    public void setForm(String form) { this.form = form; }
    public boolean isRequiresPrescription() { return requiresPrescription; }
    public void setRequiresPrescription(boolean requiresPrescription) { this.requiresPrescription = requiresPrescription; }
    public String getBarcode() { return barcode; }
    public void setBarcode(String barcode) { this.barcode = barcode; }
    public String getLabId() { return labId; }
    public void setLabId(String labId) { this.labId = labId; }
}