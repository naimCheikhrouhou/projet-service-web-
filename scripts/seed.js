
use("PharmaSim");

db.dropDatabase();

// ===============================
// 1. LABORATORIES
// ===============================

db.laboratories.insertMany([
  { _id: "L001", name: "Sanofi", country: "France", phone: "+33153077000" },
  { _id: "L002", name: "Adwya", country: "Tunisie", phone: "+21671332200" },
  { _id: "L003", name: "GSK", country: "Royaume-Uni", phone: "+442080475000" },
  { _id: "L004", name: "Pfizer", country: "États-Unis", phone: "+18008798473" },
  { _id: "L005", name: "Bayer", country: "Allemagne", phone: "+492143010" }
]);

// ===============================
// 2. CUSTOMERS
// ===============================

db.customers.insertMany([
  {
    _id: "C001", name: "Ahmed Ben Ali", cin: "12345678",
    phone: "21698111222", address: "Sfax, Tunisie",
    chronic_diseases: ["diabetes", "hypertension"]
  },
  {
    _id: "C002", name: "Salma Trabelsi", cin: "87654321",
    phone: "21655333444", address: "Tunis, Tunisie",
    chronic_diseases: []
  },
  {
    _id: "C003", name: "Youssef Gharbi", cin: "11223344",
    phone: "21622555666", address: "Sousse, Tunisie",
    chronic_diseases: ["asthma"]
  },
  {
    _id: "C004", name: "Mariem Khlifi", cin: "22334455",
    phone: "21650111222", address: "Monastir, Tunisie",
    chronic_diseases: ["anemia"]
  },
  {
    _id: "C005", name: "Karim Mansouri", cin: "33445566",
    phone: "21698123456", address: "Sfax, Tunisie",
    chronic_diseases: ["hypertension"]
  },
  {
    _id: "C006", name: "Ines Jlassi", cin: "44556677",
    phone: "21655123456", address: "Tunis, Tunisie",
    chronic_diseases: []
  },
  {
    _id: "C007", name: "Mohamed Dridi", cin: "55667788",
    phone: "21622123456", address: "Gabès, Tunisie",
    chronic_diseases: ["diabetes"]
  },
  {
    _id: "C008", name: "Amira Saidi", cin: "66778899",
    phone: "21699123456", address: "Nabeul, Tunisie",
    chronic_diseases: ["asthma", "allergy"]
  },
  {
    _id: "C009", name: "Omar Ben Salem", cin: "77889900",
    phone: "21652123456", address: "Bizerte, Tunisie",
    chronic_diseases: []
  },
  {
    _id: "C010", name: "Rania Bouazizi", cin: "88990011",
    phone: "21623123456", address: "Sousse, Tunisie",
    chronic_diseases: ["anemia"]
  }
]);

// ===============================
// 3. MEDICINES
// ===============================

db.medicines.insertMany([
  {
    _id: "M001", name: "Doliprane 500mg",
    category: "Antalgique", price: 3.5, form: "tablet",
    requires_prescription: false, barcode: "6191000000011", lab_id: "L001"
  },
  {
    _id: "M002", name: "Amoxicilline 1g",
    category: "Antibiotique", price: 8.2, form: "tablet",
    requires_prescription: true, barcode: "6191000000028", lab_id: "L002"
  },
  {
    _id: "M003", name: "Spasfon",
    category: "Antispasmodique", price: 5.0, form: "tablet",
    requires_prescription: false, barcode: "6191000000035", lab_id: "L001"
  },
  {
    _id: "M004", name: "Ventoline",
    category: "Respiratoire", price: 12.9, form: "inhaler",
    requires_prescription: true, barcode: "6191000000042", lab_id: "L003"
  },
  {
    _id: "M005", name: "Toplexil",
    category: "Antitussif", price: 6.4, form: "syrup",
    requires_prescription: false, barcode: "6191000000059", lab_id: "L002"
  },
  {
    _id: "M006", name: "Efferalgan 1g",
    category: "Antalgique", price: 4.8, form: "tablet",
    requires_prescription: false, barcode: "6191000000066", lab_id: "L001"
  },
  {
    _id: "M007", name: "Augmentin 1g",
    category: "Antibiotique", price: 11.5, form: "tablet",
    requires_prescription: true, barcode: "6191000000073", lab_id: "L004"
  },
  {
    _id: "M008", name: "Zyrtec 10mg",
    category: "Antiallergique", price: 7.2, form: "tablet",
    requires_prescription: false, barcode: "6191000000080", lab_id: "L003"
  },
  {
    _id: "M009", name: "Gaviscon",
    category: "Digestif", price: 9.6, form: "syrup",
    requires_prescription: false, barcode: "6191000000097", lab_id: "L005"
  },
  {
    _id: "M010", name: "Omeprazole 20mg",
    category: "Digestif", price: 6.3, form: "capsule",
    requires_prescription: false, barcode: "6191000000103", lab_id: "L002"
  },
  {
    _id: "M011", name: "Aerius 5mg",
    category: "Antiallergique", price: 8.5, form: "tablet",
    requires_prescription: false, barcode: "6191000000110", lab_id: "L004"
  },
  {
    _id: "M012", name: "Bepanthen",
    category: "Dermatologique", price: 10.2, form: "cream",
    requires_prescription: false, barcode: "6191000000127", lab_id: "L005"
  },
  {
    _id: "M013", name: "Spasfon Lyoc",
    category: "Antispasmodique", price: 5.8, form: "tablet",
    requires_prescription: false, barcode: "6191000000134", lab_id: "L001"
  },
  {
    _id: "M014", name: "Vitamine C 1000mg",
    category: "Vitamine", price: 7.5, form: "tablet",
    requires_prescription: false, barcode: "6191000000141", lab_id: "L002"
  },
  {
    _id: "M015", name: "Fervex",
    category: "Antalgique", price: 6.9, form: "sachet",
    requires_prescription: false, barcode: "6191000000158", lab_id: "L001"
  }
]);

// ===============================
// 4. PHARMACIES
// ===============================

db.pharmacies.insertMany([
  {
    _id: "P001", name: "Pharmacie Centrale",
    address: "Avenue Habib Bourguiba", city: "Sfax",
    phone: "21674222333",
    medicines_stock: [
      { medicine_id: "M001", quantity: NumberInt(100) },
      { medicine_id: "M002", quantity: NumberInt(40) },
      { medicine_id: "M003", quantity: NumberInt(5) },
      { medicine_id: "M005", quantity: NumberInt(60) },
      { medicine_id: "M006", quantity: NumberInt(35) },
      { medicine_id: "M007", quantity: NumberInt(20) },
      { medicine_id: "M010", quantity: NumberInt(50) },
      { medicine_id: "M014", quantity: NumberInt(70) }
    ]
  },
  {
    _id: "P002", name: "Pharmacie El Manar",
    address: "Rue de Marseille", city: "Tunis",
    phone: "21671444555",
    medicines_stock: [
      { medicine_id: "M001", quantity: NumberInt(80) },
      { medicine_id: "M004", quantity: NumberInt(20) },
      { medicine_id: "M008", quantity: NumberInt(45) },
      { medicine_id: "M009", quantity: NumberInt(30) },
      { medicine_id: "M011", quantity: NumberInt(25) }
    ]
  },
  {
    _id: "P003", name: "Pharmacie Ennasr",
    address: "Avenue Hedi Nouira", city: "Ariana",
    phone: "21671222334",
    medicines_stock: [
      { medicine_id: "M002", quantity: NumberInt(30) },
      { medicine_id: "M003", quantity: NumberInt(40) },
      { medicine_id: "M006", quantity: NumberInt(60) },
      { medicine_id: "M008", quantity: NumberInt(15) },
      { medicine_id: "M012", quantity: NumberInt(35) }
    ]
  },
  {
    _id: "P004", name: "Pharmacie du Sahel",
    address: "Avenue de la République", city: "Sousse",
    phone: "21673222334",
    medicines_stock: [
      { medicine_id: "M001", quantity: NumberInt(50) },
      { medicine_id: "M005", quantity: NumberInt(25) },
      { medicine_id: "M007", quantity: NumberInt(15) },
      { medicine_id: "M009", quantity: NumberInt(20) },
      { medicine_id: "M013", quantity: NumberInt(40) },
      { medicine_id: "M015", quantity: NumberInt(55) }
    ]
  },
  {
    _id: "P005", name: "Pharmacie El Wafa",
    address: "Avenue Farhat Hached", city: "Monastir",
    phone: "21673444556",
    medicines_stock: [
      { medicine_id: "M004", quantity: NumberInt(10) },
      { medicine_id: "M010", quantity: NumberInt(30) },
      { medicine_id: "M011", quantity: NumberInt(40) },
      { medicine_id: "M012", quantity: NumberInt(20) },
      { medicine_id: "M014", quantity: NumberInt(50) },
      { medicine_id: "M015", quantity: NumberInt(25) }
    ]
  }
]);

// ===============================
// 5. SALES
// ===============================

db.sales.insertMany([
  {
    _id: "S001", customer_id: "C001", pharmacy_id: "P001",
    date: ISODate("2026-12-01T09:15:00Z"),
    items: [
      { medicine_id: "M001", quantity: NumberInt(2), unit_price: 3.5 }
    ],
    total: 7.0, payment_method: "cash"
  },
  {
    _id: "S002", customer_id: "C002", pharmacy_id: "P002",
    date: ISODate("2026-12-02T16:40:00Z"),
    items: [
      { medicine_id: "M001", quantity: NumberInt(1), unit_price: 3.5 },
      { medicine_id: "M004", quantity: NumberInt(1), unit_price: 12.9 }
    ],
    total: 16.4, payment_method: "card"
  },
  {
    _id: "S003", customer_id: "C003", pharmacy_id: "P004",
    date: ISODate("2026-12-03T10:20:00Z"),
    items: [
      { medicine_id: "M004", quantity: NumberInt(1), unit_price: 12.9 },
      { medicine_id: "M008", quantity: NumberInt(2), unit_price: 7.2 }
    ],
    total: 27.3, payment_method: "cash"
  },
  {
    _id: "S004", customer_id: "C004", pharmacy_id: "P005",
    date: ISODate("2026-12-04T14:30:00Z"),
    items: [
      { medicine_id: "M006", quantity: NumberInt(2), unit_price: 4.8 },
      { medicine_id: "M014", quantity: NumberInt(1), unit_price: 7.5 }
    ],
    total: 17.1, payment_method: "card"
  },
  {
    _id: "S005", customer_id: "C005", pharmacy_id: "P001",
    date: ISODate("2026-12-05T11:00:00Z"),
    items: [
      { medicine_id: "M010", quantity: NumberInt(3), unit_price: 6.3 }
    ],
    total: 18.9, payment_method: "cash"
  },
  {
    _id: "S006", customer_id: "C006", pharmacy_id: "P002",
    date: ISODate("2026-12-06T09:45:00Z"),
    items: [
      { medicine_id: "M008", quantity: NumberInt(1), unit_price: 7.2 },
      { medicine_id: "M011", quantity: NumberInt(1), unit_price: 8.5 }
    ],
    total: 15.7, payment_method: "card"
  },
  {
    _id: "S007", customer_id: "C007", pharmacy_id: "P001",
    date: ISODate("2026-12-07T13:15:00Z"),
    items: [
      { medicine_id: "M002", quantity: NumberInt(1), unit_price: 8.2 },
      { medicine_id: "M001", quantity: NumberInt(2), unit_price: 3.5 }
    ],
    total: 15.2, payment_method: "cash"
  },
  {
    _id: "S008", customer_id: "C008", pharmacy_id: "P003",
    date: ISODate("2026-12-08T15:30:00Z"),
    items: [
      { medicine_id: "M012", quantity: NumberInt(1), unit_price: 10.2 },
      { medicine_id: "M008", quantity: NumberInt(2), unit_price: 7.2 }
    ],
    total: 24.6, payment_method: "card"
  },
  {
    _id: "S009", customer_id: "C009", pharmacy_id: "P004",
    date: ISODate("2026-12-09T10:10:00Z"),
    items: [
      { medicine_id: "M015", quantity: NumberInt(2), unit_price: 6.9 }
    ],
    total: 13.8, payment_method: "cash"
  },
  {
    _id: "S010", customer_id: "C010", pharmacy_id: "P005",
    date: ISODate("2026-12-10T17:00:00Z"),
    items: [
      { medicine_id: "M014", quantity: NumberInt(2), unit_price: 7.5 },
      { medicine_id: "M010", quantity: NumberInt(1), unit_price: 6.3 }
    ],
    total: 21.3, payment_method: "card"
  },
  {
    _id: "S011", customer_id: "C001", pharmacy_id: "P001",
    date: ISODate("2026-12-11T09:30:00Z"),
    items: [
      { medicine_id: "M006", quantity: NumberInt(2), unit_price: 4.8 },
      { medicine_id: "M003", quantity: NumberInt(1), unit_price: 5.0 }
    ],
    total: 14.6, payment_method: "cash"
  },
  {
    _id: "S012", customer_id: "C003", pharmacy_id: "P004",
    date: ISODate("2026-12-12T12:00:00Z"),
    items: [
      { medicine_id: "M013", quantity: NumberInt(2), unit_price: 5.8 },
      { medicine_id: "M005", quantity: NumberInt(1), unit_price: 6.4 }
    ],
    total: 18.0, payment_method: "card"
  },
  {
    _id: "S013", customer_id: "C005", pharmacy_id: "P001",
    date: ISODate("2026-12-13T16:20:00Z"),
    items: [
      { medicine_id: "M007", quantity: NumberInt(1), unit_price: 11.5 },
      { medicine_id: "M010", quantity: NumberInt(2), unit_price: 6.3 }
    ],
    total: 24.1, payment_method: "cash"
  },
  {
    _id: "S014", customer_id: "C008", pharmacy_id: "P003",
    date: ISODate("2026-12-14T11:40:00Z"),
    items: [
      { medicine_id: "M002", quantity: NumberInt(1), unit_price: 8.2 },
      { medicine_id: "M006", quantity: NumberInt(1), unit_price: 4.8 }
    ],
    total: 13.0, payment_method: "card"
  },
  {
    _id: "S015", customer_id: "C002", pharmacy_id: "P002",
    date: ISODate("2026-12-15T10:00:00Z"),
    items: [
      { medicine_id: "M009", quantity: NumberInt(1), unit_price: 9.6 },
      { medicine_id: "M011", quantity: NumberInt(2), unit_price: 8.5 }
    ],
    total: 26.6, payment_method: "cash"
  }
]);

// ===============================
// 6. INDEXES
// ===============================

db.customers.createIndex({ cin: 1 }, { unique: true });
db.medicines.createIndex({ barcode: 1 }, { unique: true });
db.medicines.createIndex({ category: 1 });
db.sales.createIndex({ customer_id: 1 });
db.sales.createIndex({ pharmacy_id: 1 });
db.sales.createIndex({ date: -1 });
db.pharmacies.createIndex({ city: 1 });

