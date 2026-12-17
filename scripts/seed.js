
use("PharmaSim");

db.dropDatabase();

// =============================================
// 1. LABORATORIES - 5 LABORATORIES
// =============================================

db.laboratories.insertMany([
  { _id: "L001", name: "Sanofi", country: "France", phone: "+33153077000" },
  { _id: "L002", name: "Adwya", country: "Tunisie", phone: "+21671332200" },
  { _id: "L003", name: "GSK", country: "Royaume-Uni", phone: "+442080475000" },
  { _id: "L004", name: "Pfizer", country: "Etats-Unis", phone: "+18008798473" },
  { _id: "L005", name: "Bayer", country: "Allemagne", phone: "+492143010" }
]);

// =============================================
// 2. CUSTOMERS - 200 CUSTOMERS
// =============================================

const firstNames = [
  "Ahmed", "Mohamed", "Youssef", "Karim", "Omar",
  "Ali", "Mehdi", "Sami", "Walid", "Anis",
  "Salma", "Mariem", "Ines", "Amira", "Rania",
  "Nour", "Sarra", "Yasmine", "Fatma", "Hana"
];

const lastNames = [
  "Ben Ali", "Trabelsi", "Gharbi", "Mansouri",
  "Khlifi", "Jlassi", "Dridi", "Saidi",
  "Ben Salem", "Bouazizi", "Hamdi", "Chaabane",
  "Ayari", "Bouzid", "Mahjoub", "Rebai",
  "Kacem", "Sfar", "Haddad", "Mejri"
];

const cities = [
  "Sfax", "Tunis", "Sousse", "Monastir",
  "Nabeul", "Gabès", "Bizerte", "Kairouan",
  "Mahdia", "Ariana"
];

const diseases = [
  [],
  ["diabetes"],
  ["hypertension"],
  ["asthma"],
  ["anemia"],
  ["diabetes", "hypertension"],
  ["asthma", "allergy"],
  ["hypertension", "diabetes"]
];

const customers = Array.from({ length: 200 }, (_, i) => ({
  _id: `C${String(i + 1).padStart(3, "0")}`,
  name: `${firstNames[i % 20]} ${lastNames[Math.floor(i / 20)]}`,
  cin: String(10000000 + i),
  phone: `216${String(20000000 + i)}`,
  address: `${cities[i % 10]}, Tunisie`,
  chronic_diseases: diseases[i % diseases.length]
}));

db.customers.insertMany(customers);

// =============================================
// 3. MEDICINES - 15 MEDICINES
// =============================================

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

// =============================================
// 4. PHARMACIES - 50 PHARMACIES
// =============================================

const pharmacyNames = [
  "Centrale", "El Manar", "Ennasr", "Du Sahel",
  "El Wafa", "Les Jasmins", "Ibn Sina", "El Amal",
  "La Sante", "El Hayet"
];

const streets = [
  "Avenue Habib Bourguiba",
  "Avenue de la Republique",
  "Rue de Marseille",
  "Avenue Farhat Hached",
  "Rue de Palestine",
  "Avenue Hedi Nouira",
  "Rue de l'Independance",
  "Avenue de la Liberte",
  "Rue Ibn Khaldoun",
  "Avenue de Carthage"
];

const medicineIds = Array.from(
  { length: 15 },
  (_, i) => `M${String(i + 1).padStart(3, "0")}`
);

const pharmacies = Array.from({ length: 50 }, (_, i) => {
  const stockSize = 8 + (i % 5);

  const medicines_stock = Array.from(
    { length: stockSize },
    (_, j) => ({
      medicine_id: medicineIds[(i * 3 + j) % 15],
      quantity: NumberInt(5 + ((i * 17 + j * 13) % 150))
    })
  );

  return {
    _id: `P${String(i + 1).padStart(3, "0")}`,
    name: `Pharmacie ${pharmacyNames[i % 10]} ${i >= 10 ? Math.floor(i / 10) + 1 : ""}`.trim(),
    address: streets[i % 10],
    city: cities[i % 10],
    phone: `216${String(70000000 + i)}`,
    medicines_stock
  };
});

db.pharmacies.insertMany(pharmacies);

// =============================================
// 5. SALES - 1000 AUTOMATIC SALES
// =============================================

const medicines = db.medicines.find().toArray();

const sales = Array.from({ length: 1000 }, (_, i) => {

  const customerIndex = (i * 17 + 3) % 200;
  const pharmacyIndex = (i * 7 + 2) % 50;

  const customerId = `C${String(customerIndex + 1).padStart(3, "0")}`;
  const pharmacyId = `P${String(pharmacyIndex + 1).padStart(3, "0")}`;

  // Each sale contains between 1 and 4 different medicines
  const itemCount = 1 + (i % 4);
  const selectedItems = [];

  for (let j = 0; j < itemCount; j++) {
    const medicine = medicines[(i * 3 + j * 7) % medicines.length];

    const quantity = 1 + ((i + j) % 4);

    selectedItems.push({
      medicine_id: medicine._id,
      quantity: NumberInt(quantity),
      unit_price: medicine.price
    });
  }

  const total = Number(
    selectedItems.reduce(
      (sum, item) => sum + item.quantity * item.unit_price,
      0
    ).toFixed(2)
  );

  // Spread transactions across 2026
  const date = new Date(
    Date.UTC(2026, 0, 1) + i * 86400000 / 3
  );

  return {
    _id: `S${String(i + 1).padStart(4, "0")}`,
    customer_id: customerId,
    pharmacy_id: pharmacyId,
    date,
    items: selectedItems,
    total,
    payment_method: ["cash", "card", "online"][i % 3]
  };
});

db.sales.insertMany(sales);

// =============================================
// 6. INDEXES
// =============================================

db.customers.createIndex({ cin: 1 }, { unique: true });
db.customers.createIndex({ name: 1 });

db.medicines.createIndex({ barcode: 1 }, { unique: true });
db.medicines.createIndex({ category: 1 });
db.medicines.createIndex({ lab_id: 1 });

db.pharmacies.createIndex({ city: 1 });

db.sales.createIndex({ customer_id: 1 });
db.sales.createIndex({ pharmacy_id: 1 });
db.sales.createIndex({ date: -1 });

// =============================================
// 7. FINAL VERIFICATION
// =============================================

print("=================================");
print("       PHARMASIM DATABASE");
print("=================================");

print("Customers: " + db.customers.countDocuments());
print("Medicines: " + db.medicines.countDocuments());
print("Laboratories: " + db.laboratories.countDocuments());
print("Pharmacies: " + db.pharmacies.countDocuments());
print("Sales: " + db.sales.countDocuments());

print("=================================");
print("       SEED COMPLETED!");
print("=================================");
