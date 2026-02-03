// Câu 1
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2
const products = [
  new Product(1, "PlayStation 5", 16000000, 5, "Home Console", true),
  new Product(2, "Xbox Series X", 15500000, 0, "Home Console", true),
  new Product(3, "Nintendo Switch OLED", 9000000, 8, "Handheld Console", true),
  new Product(4, "Nintendo Switch Lite", 5500000, 3, "Handheld Console", false),
  new Product(5, "Steam Deck", 18000000, 2, "Handheld Console", true),
  new Product(6, "PlayStation Portal", 6000000, 6, "Accessories", true),
];

// Câu 3
const nameAndPrice = products.map(p => ({
  name: p.name,
  price: p.price
}));
console.log("Câu 3:", nameAndPrice);

// Câu 4
const inStockProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4:", inStockProducts);

// Câu 5
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("Câu 5:", hasExpensiveProduct);

// Câu 6
const allAccessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable);
console.log("Câu 6:", allAccessoriesAvailable);

// Câu 7
const totalInventoryValue = products.reduce(
  (total, p) => total + p.price * p.quantity,
  0
);
console.log("Câu 7:", totalInventoryValue);

// Câu 8
console.log("Câu 8:");
for (const p of products) {
  console.log(
    `Tên: ${p.name} - Danh mục: ${p.category} - Trạng thái: ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`
  );
}

// Câu 9
console.log("Câu 9:");
for (const key in products[0]) {
  console.log(`${key}: ${products[0][key]}`);
}

// Câu 10
const availableInStockNames = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);

console.log("Câu 10:", availableInStockNames);

