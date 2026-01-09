
const menuData = [
  {
    "id": 1,
    "name": "Curry Chicken",
    "category": "Nasi Padang",
    "price": 2.0
  },
  {
    "id": 2,
    "name": "Curry Fish",
    "category": "Nasi Padang",
    "price": 2.0
  },
  {
    "id": 3,
    "name": "Asorted Fried Fish",
    "category": "Nasi Padang",
    "price": 2.5
  },
  {
    "id": 4,
    "name": "Plain Rice",
    "category": "Nasi Padang",
    "price": 0.6
  },
  {
    "id": 5,
    "name": "Asorted Fish Soup",
    "category": "Nasi Padang",
    "price": 2.5
  },
  {
    "id": 6,
    "name": "Asorted Chicken Soup",
    "category": "Nasi Padang",
    "price": 2.0
  },
  {
    "id": 7,
    "name": "Asorted Fried Chicken",
    "category": "Nasi Padang",
    "price": 2.0
  },
  {
    "id": 8,
    "name": "Mussels",
    "category": "Nasi Padang",
    "price": 2.0
  },
  {
    "id": 9,
    "name": "Asorted Fish Cake",
    "category": "Nasi Padang",
    "price": 1.0
  },
  {
    "id": 10,
    "name": "Asorted Vegetable Dry/Soup",
    "category": "Nasi Padang",
    "price": 0.8
  },
  {
    "id": 11,
    "name": "Potato Wedges Fried/Chili",
    "category": "Nasi Padang",
    "price": 0.6
  },
  {
    "id": 12,
    "name": "Asorted Tempe Fried/Chili",
    "category": "Nasi Padang",
    "price": 0.6
  },
  {
    "id": 13,
    "name": "Chicken Nuggets / Chicken Seaweed",
    "category": "Nasi Padang",
    "price": 0.9
  },
  {
    "id": 14,
    "name": "Asorted Hotdog Fried/Chili",
    "category": "Nasi Padang",
    "price": 0.6
  },
  {
    "id": 15,
    "name": "Fish Cake/ Fish Fillet/ Chili",
    "category": "Nasi Padang",
    "price": 0.8
  },
  {
    "id": 16,
    "name": "Chicken Cutlet/ Popcorn Japanese Chicken",
    "category": "Nasi Padang",
    "price": 1.2
  },
  {
    "id": 17,
    "name": "Asorted Beancurd/ Tofu Fried/ Chili/ Soup",
    "category": "Nasi Padang",
    "price": 0.7
  },
  {
    "id": 18,
    "name": "Beef Rendang",
    "category": "Nasi Padang",
    "price": 2.0
  },
  {
    "id": 19,
    "name": "Beef liver/ Beef lung",
    "category": "Nasi Padang",
    "price": 2.0
  },
  {
    "id": 20,
    "name": "Curry puff/ Sardine puff",
    "category": "Nasi Padang",
    "price": 0.5
  },
  {
    "id": 21,
    "name": "Sotong/ Cuttlefish",
    "category": "Nasi Padang",
    "price": 2.0
  },
  {
    "id": 22,
    "name": "Asorted Traditional Kueh",
    "category": "Nasi Padang",
    "price": 0.5
  },
  {
    "id": 23,
    "name": "Vegerarian Fried Rice",
    "category": "Mini Wok",
    "price": 3.0
  },
  {
    "id": 24,
    "name": "Fried Rice",
    "category": "Mini Wok",
    "price": 3.0
  },
  {
    "id": 25,
    "name": "Beef Fried Rice",
    "category": "Mini Wok",
    "price": 4.5
  },
  {
    "id": 26,
    "name": "Prawn Paste Chicken Rice",
    "category": "Mini Wok",
    "price": 3.5
  },
  {
    "id": 27,
    "name": "Horfun",
    "category": "Mini Wok",
    "price": 4.0
  },
  {
    "id": 28,
    "name": "Beef Horfun",
    "category": "Mini Wok",
    "price": 4.5
  },
  {
    "id": 29,
    "name": "Mui Fun",
    "category": "Mini Wok",
    "price": 4.0
  },
  {
    "id": 30,
    "name": "Hokkien Mee",
    "category": "Mini Wok",
    "price": 4.0
  },
  {
    "id": 31,
    "name": "White RIce",
    "category": "Mini Wok",
    "price": 0.5
  },
  {
    "id": 32,
    "name": "Egg",
    "category": "Mini Wok",
    "price": 0.5
  },
  {
    "id": 33,
    "name": "Nasi Lemak",
    "category": "Muslim Food",
    "price": 3.0
  },
  {
    "id": 34,
    "name": "Mee Rebus",
    "category": "Muslim Food",
    "price": 2.5
  },
  {
    "id": 35,
    "name": "Mee Siam",
    "category": "Muslim Food",
    "price": 2.5
  },
  {
    "id": 36,
    "name": "Mee Soto/Mee Hoon Soto",
    "category": "Muslim Food",
    "price": 2.5
  },
  {
    "id": 37,
    "name": "Macaroni Soup",
    "category": "Muslim Food",
    "price": 2.0
  },
  {
    "id": 38,
    "name": "Mee Goreng",
    "category": "Muslim Food",
    "price": 1.0
  },
  {
    "id": 39,
    "name": "Kway Teow",
    "category": "Muslim Food",
    "price": 1.0
  },
  {
    "id": 40,
    "name": "Bee Hoon/ Maggi",
    "category": "Muslim Food",
    "price": 1.0
  },
  {
    "id": 41,
    "name": "Macaroni Fried/Chili",
    "category": "Muslim Food",
    "price": 1.0
  },
  {
    "id": 42,
    "name": "Yong Tau Foo (6 item soup/dry)",
    "category": "Go Makan",
    "price": 4.0
  },
  {
    "id": 43,
    "name": "1 item",
    "category": "Go Makan",
    "price": 0.6
  },
  {
    "id": 44,
    "name": "White Rice/ Yellow Mee/ Bee Hoon",
    "category": "Go Makan",
    "price": 0.6
  },
  {
    "id": 45,
    "name": "Brown Rice/ Maggie Mee/ Mee Sua",
    "category": "Go Makan",
    "price": 0.8
  },
  {
    "id": 46,
    "name": "Tom Yam Soup",
    "category": "Go Makan",
    "price": 0.8
  },
  {
    "id": 47,
    "name": "Chicken Cutlet Rice",
    "category": "Go Makan",
    "price": 4.5
  },
  {
    "id": 48,
    "name": "Chicken Cutlet Noodle",
    "category": "Go Makan",
    "price": 4.5
  },
  {
    "id": 49,
    "name": "Extra Chicken",
    "category": "Go Makan",
    "price": 1.0
  },
  {
    "id": 50,
    "name": "Add 2pc Wanton",
    "category": "Go Makan",
    "price": 1.0
  },
  {
    "id": 51,
    "name": "Chicken Macaroni",
    "category": "Go Makan",
    "price": 3.0
  },
  {
    "id": 52,
    "name": "Creamy Chicken Porridge",
    "category": "Go Makan",
    "price": 3.0
  },
  {
    "id": 53,
    "name": "Creamy Chicken Porridge Upsize",
    "category": "Go Makan",
    "price": 4.0
  },
  {
    "id": 54,
    "name": "Sliced Fish Soup",
    "category": "Fish Soup & Ban Mian",
    "price": 4.0
  },
  {
    "id": 55,
    "name": "Tom Yam Fish Soup",
    "category": "Fish Soup & Ban Mian",
    "price": 4.8
  },
  {
    "id": 56,
    "name": "Fried Fish Soup",
    "category": "Fish Soup & Ban Mian",
    "price": 4.0
  },
  {
    "id": 57,
    "name": "Tom Yam Fried Fish Soup",
    "category": "Fish Soup & Ban Mian",
    "price": 4.8
  },
  {
    "id": 58,
    "name": "Double Fish Soup",
    "category": "Fish Soup & Ban Mian",
    "price": 5.0
  },
  {
    "id": 59,
    "name": "Tom Yam Double Fish Soup",
    "category": "Fish Soup & Ban Mian",
    "price": 5.8
  },
  {
    "id": 60,
    "name": "Seafood Soup",
    "category": "Fish Soup & Ban Mian",
    "price": 4.8
  },
  {
    "id": 61,
    "name": "Tomyam Seafood Soup",
    "category": "Fish Soup & Ban Mian",
    "price": 4.8
  },
  {
    "id": 62,
    "name": "Ban Mian",
    "category": "Fish Soup & Ban Mian",
    "price": 3.3
  },
  {
    "id": 63,
    "name": "You Mian",
    "category": "Fish Soup & Ban Mian",
    "price": 3.3
  },
  {
    "id": 64,
    "name": "Dried Noodle (Pork)",
    "category": "Fish Soup & Ban Mian",
    "price": 3.6
  },
  {
    "id": 65,
    "name": "Dried Noodle (Sliced Fish)",
    "category": "Fish Soup & Ban Mian",
    "price": 4.3
  },
  {
    "id": 66,
    "name": "Dried Noodle (Fried FIsh)",
    "category": "Fish Soup & Ban Mian",
    "price": 4.3
  },
  {
    "id": 67,
    "name": "Apple (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.4
  },
  {
    "id": 68,
    "name": "Chinese Pear (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.5
  },
  {
    "id": 69,
    "name": "Grape Fruit (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.4
  },
  {
    "id": 70,
    "name": "Guava (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.4
  },
  {
    "id": 71,
    "name": "Papaya (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.6
  },
  {
    "id": 72,
    "name": "Watermelon (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.4
  },
  {
    "id": 73,
    "name": "Banana (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.5
  },
  {
    "id": 74,
    "name": "Dragonfruit (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.5
  },
  {
    "id": 75,
    "name": "Honeydew (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.5
  },
  {
    "id": 76,
    "name": "Pineapple (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.6
  },
  {
    "id": 77,
    "name": "Rockmelon (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 0.8
  },
  {
    "id": 78,
    "name": "Kiwi (Whole fruit)",
    "category": "Fruit",
    "price": 1.1
  },
  {
    "id": 79,
    "name": "Mango (Fruit - Half Slice)",
    "category": "Fruit",
    "price": 1.2
  },
  {
    "id": 80,
    "name": "Papaya Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 81,
    "name": "Watermelon Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 82,
    "name": "Apple Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 83,
    "name": "Banana Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 84,
    "name": "Orange Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 85,
    "name": "Chinese Pear Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 86,
    "name": "Honeydew Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 87,
    "name": "Starfruit Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 88,
    "name": "Dragonfruit Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 89,
    "name": "Tomato Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 90,
    "name": "Guava Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 91,
    "name": "ABC Juice",
    "category": "Fruit",
    "price": 1.5
  },
  {
    "id": 92,
    "name": "Carrot Juice",
    "category": "Fruit",
    "price": 1.8
  },
  {
    "id": 93,
    "name": "Avacodo Juice",
    "category": "Fruit",
    "price": 1.8
  },
  {
    "id": 94,
    "name": "Mixed juice",
    "category": "Fruit",
    "price": 2.5
  },
  {
    "id": 95,
    "name": "Vegetable Pau",
    "category": "Snack/ Soft Drink",
    "price": 0.7
  },
  {
    "id": 96,
    "name": "Tau Sar Pau",
    "category": "Snack/ Soft Drink",
    "price": 0.7
  },
  {
    "id": 97,
    "name": "Lian Yong Pau",
    "category": "Snack/ Soft Drink",
    "price": 0.7
  },
  {
    "id": 98,
    "name": "Yam Pau",
    "category": "Snack/ Soft Drink",
    "price": 0.8
  },
  {
    "id": 99,
    "name": "Big Chicken Pau",
    "category": "Snack/ Soft Drink",
    "price": 1.4
  },
  {
    "id": 100,
    "name": "Big Pau",
    "category": "Snack/ Soft Drink",
    "price": 1.4
  },
  {
    "id": 101,
    "name": "Char Siew Pau",
    "category": "Snack/ Soft Drink",
    "price": 0.7
  },
  {
    "id": 102,
    "name": "Sweet Corn Pau",
    "category": "Snack/ Soft Drink",
    "price": 0.7
  },
  {
    "id": 103,
    "name": "Siew Mai",
    "category": "Snack/ Soft Drink",
    "price": 0.7
  },
  {
    "id": 104,
    "name": "Lo Mai Kai",
    "category": "Snack/ Soft Drink",
    "price": 1.4
  },
  {
    "id": 105,
    "name": "Fan Choy",
    "category": "Snack/ Soft Drink",
    "price": 1.5
  },
  {
    "id": 106,
    "name": "Chee Cheong Fun (2 rolls)",
    "category": "Snack/ Soft Drink",
    "price": 1.6
  },
  {
    "id": 107,
    "name": "Chwee Kueh (4pcs)",
    "category": "Snack/ Soft Drink",
    "price": 1.6
  },
  {
    "id": 108,
    "name": "Tea O",
    "category": "Hot/Cold Drinks",
    "price": 0.5
  },
  {
    "id": 109,
    "name": "Coffee O",
    "category": "Hot/Cold Drinks",
    "price": 0.5
  },
  {
    "id": 110,
    "name": "Tea",
    "category": "Hot/Cold Drinks",
    "price": 0.6
  },
  {
    "id": 111,
    "name": "Coffee",
    "category": "Hot/Cold Drinks",
    "price": 0.6
  },
  {
    "id": 112,
    "name": "Tea C",
    "category": "Hot/Cold Drinks",
    "price": 0.7
  },
  {
    "id": 113,
    "name": "Coffee C",
    "category": "Hot/Cold Drinks",
    "price": 0.7
  },
  {
    "id": 114,
    "name": "Milo",
    "category": "Hot/Cold Drinks",
    "price": 0.7
  },
  {
    "id": 115,
    "name": "Nescafe",
    "category": "Hot/Cold Drinks",
    "price": 0.7
  },
  {
    "id": 116,
    "name": "Toast Bread",
    "category": "Hot/Cold Drinks",
    "price": 1.0
  },
  {
    "id": 117,
    "name": "2 eggs",
    "category": "Hot/Cold Drinks",
    "price": 1.2
  },
  {
    "id": 118,
    "name": "Homemade lemon tea (hot)",
    "category": "Hot/Cold Drinks",
    "price": 0.7
  },
  {
    "id": 119,
    "name": "Homemade lemon tea (iced)",
    "category": "Hot/Cold Drinks",
    "price": 1.3
  },
  {
    "id": 120,
    "name": "Chicken French Tacos",
    "category": "Sandwiches and Salad Bar",
    "price": 0.0
  },
  {
    "id": 121,
    "name": "Salad (Fresh Green + 4 Toppings + 1 dressing)",
    "category": "Sandwiches and Salad Bar",
    "price": 4.5
  },
  {
    "id": 122,
    "name": "Add topping",
    "category": "Sandwiches and Salad Bar",
    "price": 0.5
  },
  {
    "id": 123,
    "name": "Add side",
    "category": "Sandwiches and Salad Bar",
    "price": 1.0
  },
  {
    "id": 124,
    "name": "Chicken Breast",
    "category": "Sandwiches and Salad Bar",
    "price": 0.0
  },
  {
    "id": 125,
    "name": "Pasta",
    "category": "Sandwiches and Salad Bar",
    "price": 0.0
  },
  {
    "id": 126,
    "name": "Crab Meat",
    "category": "Sandwiches and Salad Bar",
    "price": 0.0
  },
  {
    "id": 127,
    "name": "Chicken Sausage",
    "category": "Sandwiches and Salad Bar",
    "price": 0.0
  },
  {
    "id": 128,
    "name": "Turkey Ham",
    "category": "Sandwiches and Salad Bar",
    "price": 0.0
  },
  {
    "id": 129,
    "name": "Veggie",
    "category": "Sandwiches and Salad Bar",
    "price": 0.0
  },
  {
    "id": 130,
    "name": "Mexican Chicken Chop",
    "category": "Western Food",
    "price": 5.0
  },
  {
    "id": 131,
    "name": "Hawaiian Chicken Chop",
    "category": "Western Food",
    "price": 5.7
  },
  {
    "id": 132,
    "name": "Mushroom Sauce Chicken with Rice",
    "category": "Western Food",
    "price": 4.5
  },
  {
    "id": 133,
    "name": "Black Pepper Sauce Chicken with Rice",
    "category": "Western Food",
    "price": 4.5
  },
  {
    "id": 134,
    "name": "Chicken Chop",
    "category": "Western Food",
    "price": 4.3
  },
  {
    "id": 135,
    "name": "Chicken Cutlet",
    "category": "Western Food",
    "price": 4.3
  },
  {
    "id": 136,
    "name": "Fish & Chips",
    "category": "Western Food",
    "price": 4.3
  },
  {
    "id": 137,
    "name": "Tempura Fish",
    "category": "Western Food",
    "price": 4.3
  },
  {
    "id": 138,
    "name": "Add Rice",
    "category": "Western Food",
    "price": 0.5
  },
  {
    "id": 139,
    "name": "Add Spaghetti",
    "category": "Western Food",
    "price": 1.0
  },
  {
    "id": 140,
    "name": "Grill Fish with Rice/French Fries/Mashed Potato/Salad",
    "category": "Western Food",
    "price": 4.5
  },
  {
    "id": 141,
    "name": "Grill Fish with Cheese Fries",
    "category": "Western Food",
    "price": 5.0
  },
  {
    "id": 142,
    "name": "Grill Fish with Spaghetti",
    "category": "Western Food",
    "price": 5.5
  },
  {
    "id": 143,
    "name": "Toast Set",
    "category": "Western Food",
    "price": 2.5
  },
  {
    "id": 144,
    "name": "Scramble Set",
    "category": "Western Food",
    "price": 2.7
  },
  {
    "id": 145,
    "name": "Omelette Set",
    "category": "Western Food",
    "price": 3.2
  },
  {
    "id": 146,
    "name": "Soup of the Day",
    "category": "Western Food",
    "price": 1.7
  },
  {
    "id": 147,
    "name": "Cheese Fries",
    "category": "Western Food",
    "price": 2.5
  },
  {
    "id": 148,
    "name": "French Fries",
    "category": "Western Food",
    "price": 1.7
  },
  {
    "id": 149,
    "name": "Mashed Potato",
    "category": "Western Food",
    "price": 1.7
  },
  {
    "id": 150,
    "name": "Hash Bacon",
    "category": "Western Food",
    "price": 0.6
  },
  {
    "id": 151,
    "name": "Chicken Cheese Sausage",
    "category": "Western Food",
    "price": 1.7
  },
  {
    "id": 152,
    "name": "Black Pepper Chicken Sausage",
    "category": "Western Food",
    "price": 1.3
  },
  {
    "id": 153,
    "name": "Small Sausage",
    "category": "Western Food",
    "price": 0.6
  },
  {
    "id": 154,
    "name": "Chicken Drumlets",
    "category": "Western Food",
    "price": 0.8
  },
  {
    "id": 155,
    "name": "Chicken Cheese Balls",
    "category": "Western Food",
    "price": 0.5
  },
  {
    "id": 156,
    "name": "Chicken Nuggets",
    "category": "Western Food",
    "price": 0.4
  },
  {
    "id": 157,
    "name": "Take-away Container",
    "category": "Western Food",
    "price": 0.3
  },
  {
    "id": 158,
    "name": "Seafood Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 5.8
  },
  {
    "id": 159,
    "name": "Yuan Yang Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 4.8
  },
  {
    "id": 160,
    "name": "Iberico Pork Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 5.5
  },
  {
    "id": 161,
    "name": "La La Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 4.0
  },
  {
    "id": 162,
    "name": "Fresh Fish Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 4.5
  },
  {
    "id": 163,
    "name": "Fried Fish Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 4.5
  },
  {
    "id": 164,
    "name": "Prawn Paste Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 5.5
  },
  {
    "id": 165,
    "name": "Scallop Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 4.8
  },
  {
    "id": 166,
    "name": "Smoked Duck Pao Fan / Mee",
    "category": "Seafood Pao Fan / Mee",
    "price": 4.8
  },
  {
    "id": 167,
    "name": "Add Vegetable",
    "category": "Seafood Pao Fan / Mee",
    "price": 0.8
  },
  {
    "id": 168,
    "name": "Steam Rice",
    "category": "Chinese Food (Mixed Rice)",
    "price": 0.5
  },
  {
    "id": 169,
    "name": "Brown Rice",
    "category": "Chinese Food (Mixed Rice)",
    "price": 0.3
  },
  {
    "id": 170,
    "name": "Vegetable",
    "category": "Chinese Food (Mixed Rice)",
    "price": 1.0
  },
  {
    "id": 171,
    "name": "Pork",
    "category": "Chinese Food (Mixed Rice)",
    "price": 1.5
  },
  {
    "id": 172,
    "name": "Chicken",
    "category": "Chinese Food (Mixed Rice)",
    "price": 1.5
  },
  {
    "id": 173,
    "name": "Fish Parts",
    "category": "Chinese Food (Mixed Rice)",
    "price": 1.5
  },
  {
    "id": 174,
    "name": "Whole Fish",
    "category": "Chinese Food (Mixed Rice)",
    "price": 3.0
  },
  {
    "id": 175,
    "name": "All Tofu",
    "category": "Chinese Food (Mixed Rice)",
    "price": 2.0
  },
  {
    "id": 176,
    "name": "Chicken Wing",
    "category": "Chinese Food (Mixed Rice)",
    "price": 1.5
  },
  {
    "id": 177,
    "name": "Egg",
    "category": "Chinese Food (Mixed Rice)",
    "price": 0.8
  },
  {
    "id": 178,
    "name": "Steam Egg",
    "category": "Chinese Food (Mixed Rice)",
    "price": 0.8
  },
  {
    "id": 179,
    "name": "Luncheon Meat",
    "category": "Chinese Food (Mixed Rice)",
    "price": 1.5
  },
  {
    "id": 180,
    "name": "Fish Cutlet",
    "category": "Chinese Food (Mixed Rice)",
    "price": 1.5
  },
  {
    "id": 181,
    "name": "Fish Cake",
    "category": "Chinese Food (Mixed Rice)",
    "price": 1.5
  },
  {
    "id": 182,
    "name": "Mushroom minced meat (S)",
    "category": "Noodle",
    "price": 4.5
  },
  {
    "id": 183,
    "name": "Mushroom minced meat (L)",
    "category": "Noodle",
    "price": 5.5
  },
  {
    "id": 184,
    "name": "Lor mee (S)",
    "category": "Noodle",
    "price": 4.5
  },
  {
    "id": 185,
    "name": "Lor mee (L)",
    "category": "Noodle",
    "price": 5.5
  },
  {
    "id": 186,
    "name": "Prawn mee (S)",
    "category": "Noodle",
    "price": 4.5
  },
  {
    "id": 187,
    "name": "Prawn mee (L)",
    "category": "Noodle",
    "price": 5.5
  },
  {
    "id": 188,
    "name": "Fish ball noodle (S)",
    "category": "Noodle",
    "price": 4.5
  },
  {
    "id": 189,
    "name": "Fish ball noodle (L)",
    "category": "Noodle",
    "price": 5.0
  }
];

// Simple client-side helpers
function validateOrder() {
    const name = document.getElementById('cust_name').value.trim();
    const email = document.getElementById('cust_email').value.trim();
    const items = document.getElementById('menu_items').value.trim();
    if (!name || !email || !items) {
        alert('Please fill required fields');
        return false;
    }
    // minimal validation passed
    return true;
}

function validateStatus() {
    const id = document.getElementById('order_id').value.trim();
    if (!id) {
        alert('Enter Order ID');
        return false;
    }
    return true;
}

// List of image paths in your public folder (after moving images to public/images/)
const imagePaths = [
    "images/nasi_padang.png",        // Corrected path for images in public folder
    "images/mini_wok.png",
    "images/muslim_food.png",
    "images/goMakan.png",
    "images/Fish_Soup.png",
    "images/fruit.png",
    "images/Hot_And_Cold_drinks.png",
    "images/sandwich.png",
    "images/westernFood.png",
];

// Function to add images to menu items dynamically
function addImagesToMenu() {
    // Get all the menu items
    const menuItems = document.querySelectorAll('.menu-item');

    // Loop through each menu item and assign an image
    menuItems.forEach((item, index) => {
        if (index < imagePaths.length) {  // Ensure we don't go out of bounds of the image array
            let img = document.createElement('img');
            img.setAttribute('src', imagePaths[index]);  // Use the image paths from the array
            img.setAttribute('alt', item.querySelector('h3').innerText);  // Use the menu name as alt text
            img.style.width = '100px';  // Adjust the image size if needed
            img.style.height = 'auto';
            item.insertBefore(img, item.firstChild); // Insert image before the title
        }
    });
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = menuData;
} else {
  window.menuData = menuData;
}

// Call the function to add images when page loads
window.onload = function() {
    addImagesToMenu();
};