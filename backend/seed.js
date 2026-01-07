const mongoose = require("mongoose");
const Product = require("./models/product");

mongoose.connect("mongodb://127.0.0.1:27017/pizzaheist");

const products = [
  // Unlimited Pizza - Offline
  { name: "Veggie Pizza", category: "Unlimited Pizza - Offline", price: 100, oldPrice: 150, badge: "33% OFF", available: true },
  { name: "Cheese Burst Pizza", category: "Unlimited Pizza - Offline", price: 120, oldPrice: 180, badge: "33% OFF", available: true },
  { name: "Paneer Pizza", category: "Unlimited Pizza - Offline", price: 130, oldPrice: 200, badge: "35% OFF", available: true },
  { name: "Margherita", category: "Unlimited Pizza - Offline", price: 90, oldPrice: 140, badge: "36% OFF", available: true },
  { name: "Corn Cheese Pizza", category: "Unlimited Pizza - Offline", price: 110, oldPrice: 170, badge: "35% OFF", available: true },
  { name: "BBQ Veg Pizza", category: "Unlimited Pizza - Offline", price: 140, oldPrice: 210, badge: "33% OFF", available: true },
  { name: "Farm House Pizza", category: "Unlimited Pizza - Offline", price: 150, oldPrice: 230, badge: "35% OFF", available: true },

  // Chinese - Newly Added
  { name: "Veg Fried Rice", category: "Chinese - Newly Added", price: 100, oldPrice: 160, badge: "38% OFF", available: true },
  { name: "Gobi Manchurian", category: "Chinese - Newly Added", price: 90, oldPrice: 150, badge: "40% OFF", available: true },
  { name: "Chilli Paneer", category: "Chinese - Newly Added", price: 120, oldPrice: 180, badge: "33% OFF", available: true },
  { name: "Veg Noodles", category: "Chinese - Newly Added", price: 95, oldPrice: 150, badge: "36% OFF", available: true },
  { name: "Spring Roll", category: "Chinese - Newly Added", price: 80, oldPrice: 140, badge: "43% OFF", available: true },
  { name: "Momos (6 pcs)", category: "Chinese - Newly Added", price: 90, oldPrice: 160, badge: "44% OFF", available: true },

  // Left Pizza @49 Only
  { name: "Veg Pizza Slice", category: "Left Pizza @49 Only", price: 49, oldPrice: 99, badge: "50% OFF", available: true },
  { name: "Cheese Slice", category: "Left Pizza @49 Only", price: 49, oldPrice: 95, badge: "48% OFF", available: true },
  { name: "Paneer Slice", category: "Left Pizza @49 Only", price: 49, oldPrice: 105, badge: "53% OFF", available: true },
  { name: "Corn Slice", category: "Left Pizza @49 Only", price: 49, oldPrice: 90, badge: "45% OFF", available: true },

  // Students Pizza
  { name: "Student Veg Pizza", category: "Students Pizza", price: 69, oldPrice: 129, badge: "46% OFF", available: true },
  { name: "Student Cheese Pizza", category: "Students Pizza", price: 79, oldPrice: 149, badge: "47% OFF", available: true },
  { name: "Student Paneer Pizza", category: "Students Pizza", price: 89, oldPrice: 169, badge: "47% OFF", available: true },
  { name: "Student Combo Pizza", category: "Students Pizza", price: 99, oldPrice: 199, badge: "50% OFF", available: true },
];

async function seedDB() {
  try {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("✅ Database seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding database:", err);
    process.exit(1);
  }
}

seedDB();