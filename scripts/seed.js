use("PharmaSim");
db.dropDatabase();   // ⚠️ efface l'ancienne base PharmaSim (ancien schéma)

db.customers.insertMany([
  { _id: "C001", name: "Ahmed Ben Ali", cin: "12345678", phone: "21698111222",
    address: "Sfax, Tunisie", chronic_diseases: ["diabetes", "hypertension"] },
  { _id: "C002", name: "Salma Trabelsi", cin: "87654321", phone: "21655333444",
    address: "Tunis, Tunisie", chronic_diseases: [] },
  { _id: "C003", name: "Youssef Gharbi", cin: "11223344", phone: "21622555666",
    address: "Sousse, Tunisie", chronic_diseases: ["asthma"] }
]);

db.medicines.insertMany([
  { _id: "M001", name: "Doliprane 500mg", category: "Antalgique", price: 3.5, form: "tablet",
    requires_prescription: false, barcode: "6191000000011", lab_id: "L001" },
  { _id: "M002", name: "Amoxicilline 1g", category: "Antibiotique", price: 8.2, form: "tablet",
    requires_prescription: true, barcode: "6191000000028", lab_id: "L002" },
  { _id: "M003", name: "Spasfon", category: "Antispasmodique", price: 5.0, form: "tablet",
    requires_prescription: false, barcode: "6191000000035", lab_id: "L001" },
  { _id: "M004", name: "Ventoline", category: "Respiratoire", price: 12.9, form: "inhaler",
    requires_prescription: true, barcode: "6191000000042", lab_id: "L003" },
  { _id: "M005", name: "Toplexil", category: "Antitussif", price: 6.4, form: "syrup",
    requires_prescription: false, barcode: "6191000000059", lab_id: "L002" }
]);

db.pharmacies.insertMany([
  { _id: "P001", name: "Pharmacie Centrale", address: "Avenue Habib Bourguiba", city: "Sfax",
    phone: "21674222333",
    medicines_stock: [
      { medicine_id: "M001", quantity: NumberInt(100) },
      { medicine_id: "M002", quantity: NumberInt(40) },
      { medicine_id: "M003", quantity: NumberInt(5) },
      { medicine_id: "M005", quantity: NumberInt(60) }
    ] },
  { _id: "P002", name: "Pharmacie El Manar", address: "Rue de Marseille", city: "Tunis",
    phone: "21671444555",
    medicines_stock: [
      { medicine_id: "M001", quantity: NumberInt(80) },
      { medicine_id: "M004", quantity: NumberInt(20) }
    ] }
]);

db.sales.insertMany([
  { _id: "S001", customer_id: "C001", pharmacy_id: "P001", date: ISODate("2026-12-01T09:15:00Z"),
    items: [{ medicine_id: "M001", quantity: NumberInt(2), unit_price: 3.5 }],
    total: 7.0, payment_method: "cash" },
  { _id: "S002", customer_id: "C002", pharmacy_id: "P002", date: ISODate("2026-12-02T16:40:00Z"),
    items: [{ medicine_id: "M001", quantity: NumberInt(1), unit_price: 3.5 },
            { medicine_id: "M004", quantity: NumberInt(1), unit_price: 12.9 }],
    total: 16.4, payment_method: "card" }
]);

db.customers.createIndex({ cin: 1 }, { unique: true });
db.medicines.createIndex({ barcode: 1 }, { unique: true });
db.sales.createIndex({ customer_id: 1 });
db.sales.createIndex({ pharmacy_id: 1 });