// Real menu data from NTU-EAT menu.js
export const menuItems = [
  // Nasi Padang
  { id: 1, name: "Curry Chicken", category: "Nasi Padang", price: 2.0, tags: ["halal", "spicy"], popularity: 95 },
  { id: 2, name: "Curry Fish", category: "Nasi Padang", price: 2.0, tags: ["halal", "spicy"], popularity: 88 },
  { id: 7, name: "Asorted Fried Chicken", category: "Nasi Padang", price: 2.0, tags: ["halal"], popularity: 92 },
  
  // Chinese Food
  { id: 17, name: "Sweet & Sour Pork", category: "Chinese Food", price: 2.5, tags: [], popularity: 90 },
  { id: 18, name: "Mixed Vegetable", category: "Chinese Food", price: 1.0, tags: ["vegetarian"], popularity: 75 },
  { id: 19, name: "Curry Chicken", category: "Chinese Food", price: 2.0, tags: ["spicy"], popularity: 87 },
  { id: 20, name: "Braised Egg", category: "Chinese Food", price: 0.5, tags: ["vegetarian"], popularity: 70 },
  
  // Muslim Food
  { id: 33, name: "Nasi Lemak", category: "Muslim Food", price: 3.0, tags: ["halal"], popularity: 94 },
  { id: 34, name: "Mee Rebus", category: "Muslim Food", price: 2.5, tags: ["halal"], popularity: 82 },
  { id: 35, name: "Mee Siam", category: "Muslim Food", price: 2.5, tags: ["halal"], popularity: 80 },
  
  // Western Food
  { id: 46, name: "Fish & Chips", category: "Western Food", price: 4.5, tags: [], popularity: 91 },
  { id: 47, name: "Chicken Cutlet", category: "Western Food", price: 4.0, tags: [], popularity: 89 },
  { id: 48, name: "Aglio Olio", category: "Western Food", price: 3.5, tags: ["vegetarian"], popularity: 78 },
  
  // Fish Soup
  { id: 57, name: "Fish Soup", category: "Fish Soup", price: 3.5, tags: [], popularity: 93 },
  { id: 58, name: "Ban Mian Soup", category: "Fish Soup", price: 3.0, tags: [], popularity: 86 },
  { id: 59, name: "Ban Mian Dry", category: "Fish Soup", price: 3.0, tags: [], popularity: 84 },
  
  // Mini Wok
  { id: 25, name: "Fried Rice", category: "Mini Wok", price: 3.0, tags: [], popularity: 88 },
  { id: 26, name: "Fried Noodles", category: "Mini Wok", price: 3.0, tags: [], popularity: 85 },
  { id: 27, name: "Fried Bee Hoon", category: "Mini Wok", price: 2.5, tags: [], popularity: 81 },
  
  // Beverages
  { id: 108, name: "Tea O", category: "Beverages", price: 0.5, tags: ["vegetarian", "vegan"], popularity: 72 },
  { id: 109, name: "Milo", category: "Beverages", price: 0.8, tags: ["vegetarian"], popularity: 85 },
  { id: 110, name: "Coffee", category: "Beverages", price: 0.8, tags: ["vegetarian"], popularity: 80 },
  
  // Fruit
  { id: 89, name: "Watermelon Juice", category: "Fruit", price: 1.5, tags: ["vegetarian", "vegan", "healthy"], popularity: 76 },
  { id: 90, name: "Orange Juice", category: "Fruit", price: 1.5, tags: ["vegetarian", "vegan", "healthy"], popularity: 74 },
  
  // Sandwiches
  { id: 75, name: "Egg Mayo Sandwich", category: "Sandwiches", price: 2.0, tags: ["vegetarian"], popularity: 79 },
  { id: 76, name: "Tuna Sandwich", category: "Sandwiches", price: 2.5, tags: [], popularity: 82 },
  { id: 77, name: "Chicken Sandwich", category: "Sandwiches", price: 2.5, tags: [], popularity: 83 }
];

export const categories = [
  "All",
  "Nasi Padang",
  "Chinese Food",
  "Muslim Food",
  "Western Food",
  "Fish Soup",
  "Mini Wok",
  "Beverages",
  "Fruit",
  "Sandwiches"
];
