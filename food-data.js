// Comprehensive Nutrition Database for AI Meal Estimator
// All nutritional values are normalized per 100g, plus standard piece/unit weights.

const FOOD_DATABASE = [
  // --- PROTEINS ---
  {
    id: "chicken_breast",
    name: "Chicken Breast (Boneless, Skinless)",
    aliases: ["chicken breast", "grilled chicken", "chicken", "cooked chicken", "shredded chicken"],
    category: "protein",
    per100g: { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 },
    defaultUnit: "g",
    unitWeights: { g: 1, gram: 1, grams: 1, oz: 28.35, piece: 150, breast: 175, portion: 150, cup: 140 }
  },
  {
    id: "chicken_thigh",
    name: "Chicken Thigh",
    aliases: ["chicken thigh", "chicken thighs", "dark chicken meat"],
    category: "protein",
    per100g: { calories: 209, protein: 26, carbs: 0, fat: 10.9, fiber: 0 },
    defaultUnit: "piece",
    unitWeights: { g: 1, gram: 1, grams: 1, oz: 28.35, piece: 120, thigh: 120, portion: 140 }
  },
  {
    id: "egg",
    name: "Whole Egg (Large)",
    aliases: ["egg", "eggs", "boiled egg", "fried egg", "poached egg", "scrambled egg", "scrambled eggs"],
    category: "protein",
    per100g: { calories: 143, protein: 12.6, carbs: 0.7, fat: 9.5, fiber: 0 },
    defaultUnit: "egg",
    unitWeights: { g: 1, gram: 1, grams: 1, egg: 50, eggs: 50, piece: 50, pieces: 50, large: 50 }
  },
  {
    id: "egg_white",
    name: "Egg White",
    aliases: ["egg white", "egg whites"],
    category: "protein",
    per100g: { calories: 52, protein: 10.9, carbs: 0.7, fat: 0.2, fiber: 0 },
    defaultUnit: "egg white",
    unitWeights: { g: 1, gram: 1, grams: 1, "egg white": 33, "egg whites": 33, cup: 243 }
  },
  {
    id: "salmon",
    name: "Atlantic Salmon",
    aliases: ["salmon", "salmon fillet", "grilled salmon", "baked salmon"],
    category: "protein",
    per100g: { calories: 208, protein: 20.4, carbs: 0, fat: 13.4, fiber: 0 },
    defaultUnit: "fillet",
    unitWeights: { g: 1, gram: 1, grams: 1, oz: 28.35, fillet: 170, portion: 150 }
  },
  {
    id: "canned_tuna",
    name: "Canned Tuna (in Water)",
    aliases: ["tuna", "canned tuna", "tuna in water"],
    category: "protein",
    per100g: { calories: 116, protein: 25.5, carbs: 0, fat: 0.8, fiber: 0 },
    defaultUnit: "can",
    unitWeights: { g: 1, gram: 1, grams: 1, can: 150, tin: 150, cup: 140 }
  },
  {
    id: "lean_ground_beef",
    name: "Lean Ground Beef (90/10)",
    aliases: ["ground beef", "beef mince", "minced beef", "lean beef", "beef patty", "hamburger meat"],
    category: "protein",
    per100g: { calories: 215, protein: 26.1, carbs: 0, fat: 11.5, fiber: 0 },
    defaultUnit: "g",
    unitWeights: { g: 1, gram: 1, grams: 1, oz: 28.35, patty: 115, portion: 150 }
  },
  {
    id: "beef_steak",
    name: "Beef Steak (Sirloin / Ribeye)",
    aliases: ["steak", "beef steak", "sirloin", "ribeye", "strip steak"],
    category: "protein",
    per100g: { calories: 242, protein: 27, carbs: 0, fat: 14.5, fiber: 0 },
    defaultUnit: "g",
    unitWeights: { g: 1, gram: 1, grams: 1, oz: 28.35, steak: 220, portion: 200 }
  },
  {
    id: "tofu",
    name: "Firm Tofu",
    aliases: ["tofu", "firm tofu", "bean curd"],
    category: "protein",
    per100g: { calories: 83, protein: 10, carbs: 1.9, fat: 5.3, fiber: 1.0 },
    defaultUnit: "block",
    unitWeights: { g: 1, gram: 1, grams: 1, block: 200, slice: 50, cup: 126 }
  },
  {
    id: "whey_protein",
    name: "Whey Protein Powder",
    aliases: ["whey", "protein powder", "whey protein", "protein shake", "scoop of protein"],
    category: "protein",
    per100g: { calories: 380, protein: 78, carbs: 6, fat: 4.5, fiber: 0.5 },
    defaultUnit: "scoop",
    unitWeights: { g: 1, gram: 1, grams: 1, scoop: 32, scoops: 32, serving: 32 }
  },
  {
    id: "turkey_breast",
    name: "Turkey Breast",
    aliases: ["turkey", "turkey breast", "ground turkey", "sliced turkey"],
    category: "protein",
    per100g: { calories: 135, protein: 30, carbs: 0, fat: 1.5, fiber: 0 },
    defaultUnit: "slice",
    unitWeights: { g: 1, gram: 1, grams: 1, slice: 28, slices: 28, portion: 140 }
  },
  {
    id: "shrimp",
    name: "Shrimp / Prawns",
    aliases: ["shrimp", "prawns", "grilled shrimp"],
    category: "protein",
    per100g: { calories: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0 },
    defaultUnit: "piece",
    unitWeights: { g: 1, gram: 1, grams: 1, piece: 12, pieces: 12, portion: 150, cup: 145 }
  },

  // --- CARBOHYDRATES & GRAINS ---
  {
    id: "white_rice",
    name: "White Rice (Cooked)",
    aliases: ["white rice", "cooked white rice", "jasmine rice", "basmati rice", "rice"],
    category: "carbs",
    per100g: { calories: 130, protein: 2.7, carbs: 28.2, fat: 0.3, fiber: 0.4 },
    defaultUnit: "cup",
    unitWeights: { g: 1, gram: 1, grams: 1, cup: 160, cups: 160, bowl: 200, portion: 150 }
  },
  {
    id: "brown_rice",
    name: "Brown Rice (Cooked)",
    aliases: ["brown rice", "cooked brown rice", "whole grain rice"],
    category: "carbs",
    per100g: { calories: 123, protein: 2.7, carbs: 25.6, fat: 1.0, fiber: 1.8 },
    defaultUnit: "cup",
    unitWeights: { g: 1, gram: 1, grams: 1, cup: 195, cups: 195, bowl: 200 }
  },
  {
    id: "oats",
    name: "Rolled Oats / Oatmeal",
    aliases: ["oats", "oatmeal", "rolled oats", "porridge"],
    category: "carbs",
    per100g: { calories: 379, protein: 13.2, carbs: 67.7, fat: 6.5, fiber: 10.1 },
    defaultUnit: "cup",
    unitWeights: { g: 1, gram: 1, grams: 1, cup: 80, cups: 80, bowl: 60, tbsp: 10 }
  },
  {
    id: "whole_wheat_bread",
    name: "Whole Wheat Bread",
    aliases: ["whole wheat bread", "brown bread", "multigrain bread", "toast", "whole grain bread"],
    category: "carbs",
    per100g: { calories: 247, protein: 13, carbs: 41, fat: 3.4, fiber: 7 },
    defaultUnit: "slice",
    unitWeights: { g: 1, gram: 1, grams: 1, slice: 40, slices: 40, piece: 40 }
  },
  {
    id: "white_bread",
    name: "White Bread",
    aliases: ["white bread", "white toast", "sandwich bread"],
    category: "carbs",
    per100g: { calories: 265, protein: 9, carbs: 49, fat: 3.2, fiber: 2.7 },
    defaultUnit: "slice",
    unitWeights: { g: 1, gram: 1, grams: 1, slice: 35, slices: 35 }
  },
  {
    id: "pasta",
    name: "Pasta / Spaghetti (Cooked)",
    aliases: ["pasta", "spaghetti", "penne", "macaroni", "cooked pasta", "noodles"],
    category: "carbs",
    per100g: { calories: 158, protein: 5.8, carbs: 30.9, fat: 0.9, fiber: 1.8 },
    defaultUnit: "cup",
    unitWeights: { g: 1, gram: 1, grams: 1, cup: 140, cups: 140, bowl: 220, plate: 250 }
  },
  {
    id: "potato",
    name: "Potato (Boiled / Baked)",
    aliases: ["potato", "baked potato", "boiled potato", "mashed potato", "potatoes"],
    category: "carbs",
    per100g: { calories: 87, protein: 1.9, carbs: 20.1, fat: 0.1, fiber: 1.8 },
    defaultUnit: "medium",
    unitWeights: { g: 1, gram: 1, grams: 1, medium: 170, large: 250, small: 100, potato: 170 }
  },
  {
    id: "sweet_potato",
    name: "Sweet Potato (Baked)",
    aliases: ["sweet potato", "sweet potatoes", "baked sweet potato"],
    category: "carbs",
    per100g: { calories: 90, protein: 2.0, carbs: 20.7, fat: 0.2, fiber: 3.3 },
    defaultUnit: "medium",
    unitWeights: { g: 1, gram: 1, grams: 1, medium: 150, large: 200, small: 100, potato: 150 }
  },
  {
    id: "quinoa",
    name: "Quinoa (Cooked)",
    aliases: ["quinoa", "cooked quinoa"],
    category: "carbs",
    per100g: { calories: 120, protein: 4.4, carbs: 21.3, fat: 1.9, fiber: 2.8 },
    defaultUnit: "cup",
    unitWeights: { g: 1, gram: 1, grams: 1, cup: 185, cups: 185, bowl: 185 }
  },
  {
    id: "tortilla",
    name: "Flour Tortilla / Wrap",
    aliases: ["tortilla", "wrap", "flour tortilla", "pita bread", "pita"],
    category: "carbs",
    per100g: { calories: 300, protein: 8, carbs: 50, fat: 7.5, fiber: 3.0 },
    defaultUnit: "piece",
    unitWeights: { g: 1, gram: 1, grams: 1, piece: 60, pieces: 60, wrap: 60, tortilla: 60 }
  },

  // --- DAIRY & ALTERNATIVES ---
  {
    id: "greek_yogurt",
    name: "Greek Yogurt (Plain 0% Nonfat)",
    aliases: ["greek yogurt", "plain greek yogurt", "nonfat greek yogurt", "yogurt"],
    category: "dairy",
    per100g: { calories: 59, protein: 10.3, carbs: 3.6, fat: 0.4, fiber: 0 },
    defaultUnit: "cup",
    unitWeights: { g: 1, gram: 1, grams: 1, cup: 200, cups: 200, pot: 170, tbsp: 25 }
  },
  {
    id: "whole_milk",
    name: "Whole Milk (3.25%)",
    aliases: ["milk", "whole milk", "glass of milk"],
    category: "dairy",
    per100g: { calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0 },
    defaultUnit: "cup",
    unitWeights: { g: 1, ml: 1, cup: 244, cups: 244, glass: 250 }
  },
  {
    id: "skim_milk",
    name: "Skim Milk / Low Fat Milk",
    aliases: ["skim milk", "low fat milk", "1% milk", "fat free milk"],
    category: "dairy",
    per100g: { calories: 42, protein: 3.4, carbs: 5.0, fat: 1.0, fiber: 0 },
    defaultUnit: "cup",
    unitWeights: { g: 1, ml: 1, cup: 244, cups: 244, glass: 250 }
  },
  {
    id: "almond_milk",
    name: "Unsweetened Almond Milk",
    aliases: ["almond milk", "unsweetened almond milk"],
    category: "dairy",
    per100g: { calories: 15, protein: 0.5, carbs: 0.3, fat: 1.2, fiber: 0.2 },
    defaultUnit: "cup",
    unitWeights: { g: 1, ml: 1, cup: 240, cups: 240, glass: 240 }
  },
  {
    id: "cheddar_cheese",
    name: "Cheddar Cheese",
    aliases: ["cheese", "cheddar", "cheddar cheese", "shredded cheese"],
    category: "dairy",
    per100g: { calories: 403, protein: 25, carbs: 1.3, fat: 33, fiber: 0 },
    defaultUnit: "slice",
    unitWeights: { g: 1, gram: 1, grams: 1, slice: 28, slices: 28, oz: 28.35, tbsp: 10 }
  },
  {
    id: "mozzarella",
    name: "Mozzarella Cheese",
    aliases: ["mozzarella", "mozzarella cheese"],
    category: "dairy",
    per100g: { calories: 280, protein: 22, carbs: 2.2, fat: 21, fiber: 0 },
    defaultUnit: "slice",
    unitWeights: { g: 1, gram: 1, grams: 1, slice: 30, slices: 30, ball: 125 }
  },
  {
    id: "cottage_cheese",
    name: "Cottage Cheese (Low Fat)",
    aliases: ["cottage cheese", "low fat cottage cheese"],
    category: "dairy",
    per100g: { calories: 84, protein: 11, carbs: 4.3, fat: 2.3, fiber: 0 },
    defaultUnit: "cup",
    unitWeights: { g: 1, gram: 1, grams: 1, cup: 226, cups: 226, tbsp: 30 }
  },

  // --- HEALTHY FATS & OILS ---
  {
    id: "olive_oil",
    name: "Olive Oil / Extra Virgin Olive Oil",
    aliases: ["olive oil", "extra virgin olive oil", "oil", "vegetable oil", "cooking oil"],
    category: "fats",
    per100g: { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0 },
    defaultUnit: "tbsp",
    unitWeights: { g: 1, tbsp: 14, tablespoon: 14, tablespoons: 14, tsp: 4.5, teaspoon: 4.5 }
  },
  {
    id: "butter",
    name: "Butter",
    aliases: ["butter", "salted butter", "ghee"],
    category: "fats",
    per100g: { calories: 717, protein: 0.9, carbs: 0.1, fat: 81.1, fiber: 0 },
    defaultUnit: "tbsp",
    unitWeights: { g: 1, tbsp: 14, tablespoon: 14, pat: 7, knob: 10 }
  },
  {
    id: "avocado",
    name: "Fresh Avocado",
    aliases: ["avocado", "hass avocado", "avocados", "guacamole"],
    category: "fats",
    per100g: { calories: 160, protein: 2, carbs: 8.5, fat: 14.7, fiber: 6.7 },
    defaultUnit: "half",
    unitWeights: { g: 1, half: 100, whole: 200, avocado: 200, slice: 25 }
  },
  {
    id: "peanut_butter",
    name: "Peanut Butter",
    aliases: ["peanut butter", "natural peanut butter", "pb"],
    category: "fats",
    per100g: { calories: 588, protein: 25, carbs: 20, fat: 50, fiber: 6 },
    defaultUnit: "tbsp",
    unitWeights: { g: 1, tbsp: 16, tablespoon: 16, tablespoons: 32 }
  },
  {
    id: "almonds",
    name: "Almonds",
    aliases: ["almonds", "almond", "handful of almonds"],
    category: "fats",
    per100g: { calories: 579, protein: 21.2, carbs: 21.6, fat: 49.9, fiber: 12.5 },
    defaultUnit: "handful",
    unitWeights: { g: 1, handful: 30, oz: 28.35, piece: 1.2, nuts: 30 }
  },
  {
    id: "walnuts",
    name: "Walnuts",
    aliases: ["walnuts", "walnut"],
    category: "fats",
    per100g: { calories: 654, protein: 15.2, carbs: 13.7, fat: 65.2, fiber: 6.7 },
    defaultUnit: "handful",
    unitWeights: { g: 1, handful: 30, oz: 28.35 }
  },

  // --- FRUITS ---
  {
    id: "banana",
    name: "Banana",
    aliases: ["banana", "bananas"],
    category: "fruits",
    per100g: { calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6 },
    defaultUnit: "medium",
    unitWeights: { g: 1, medium: 118, banana: 118, large: 136, small: 100 }
  },
  {
    id: "apple",
    name: "Apple",
    aliases: ["apple", "apples", "red apple", "green apple"],
    category: "fruits",
    per100g: { calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2, fiber: 2.4 },
    defaultUnit: "medium",
    unitWeights: { g: 1, medium: 182, apple: 182, large: 220, small: 149 }
  },
  {
    id: "blueberries",
    name: "Blueberries",
    aliases: ["blueberries", "blueberry", "berries"],
    category: "fruits",
    per100g: { calories: 57, protein: 0.7, carbs: 14.5, fat: 0.3, fiber: 2.4 },
    defaultUnit: "cup",
    unitWeights: { g: 1, cup: 148, cups: 148, handful: 50 }
  },
  {
    id: "strawberries",
    name: "Strawberries",
    aliases: ["strawberries", "strawberry"],
    category: "fruits",
    per100g: { calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, fiber: 2.0 },
    defaultUnit: "cup",
    unitWeights: { g: 1, cup: 152, piece: 18, berry: 18 }
  },
  {
    id: "orange",
    name: "Orange",
    aliases: ["orange", "oranges"],
    category: "fruits",
    per100g: { calories: 47, protein: 0.9, carbs: 11.8, fat: 0.1, fiber: 2.4 },
    defaultUnit: "medium",
    unitWeights: { g: 1, medium: 131, orange: 131 }
  },

  // --- VEGETABLES ---
  {
    id: "broccoli",
    name: "Broccoli",
    aliases: ["broccoli", "steamed broccoli", "cooked broccoli"],
    category: "vegetables",
    per100g: { calories: 34, protein: 2.8, carbs: 6.6, fat: 0.4, fiber: 2.6 },
    defaultUnit: "cup",
    unitWeights: { g: 1, cup: 91, head: 300, stalk: 150 }
  },
  {
    id: "spinach",
    name: "Baby Spinach",
    aliases: ["spinach", "baby spinach", "cooked spinach"],
    category: "vegetables",
    per100g: { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2 },
    defaultUnit: "cup",
    unitWeights: { g: 1, cup: 30, handful: 30, bowl: 60 }
  },
  {
    id: "mixed_salad_greens",
    name: "Mixed Salad Greens / Lettuce",
    aliases: ["salad", "greens", "lettuce", "mixed greens", "arugula", "romaine"],
    category: "vegetables",
    per100g: { calories: 17, protein: 1.2, carbs: 3.3, fat: 0.2, fiber: 1.3 },
    defaultUnit: "bowl",
    unitWeights: { g: 1, cup: 35, bowl: 80, plate: 100 }
  },
  {
    id: "tomato",
    name: "Fresh Tomato",
    aliases: ["tomato", "tomatoes", "cherry tomatoes"],
    category: "vegetables",
    per100g: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2 },
    defaultUnit: "medium",
    unitWeights: { g: 1, medium: 123, slice: 20, tomato: 123 }
  },
  {
    id: "cucumber",
    name: "Cucumber",
    aliases: ["cucumber", "cucumbers"],
    category: "vegetables",
    per100g: { calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5 },
    defaultUnit: "cup",
    unitWeights: { g: 1, cup: 100, cucumber: 200, slice: 10 }
  },
  {
    id: "bell_pepper",
    name: "Bell Pepper",
    aliases: ["bell pepper", "capsicum", "sweet pepper", "red pepper", "green pepper"],
    category: "vegetables",
    per100g: { calories: 26, protein: 1.0, carbs: 6.0, fat: 0.3, fiber: 2.1 },
    defaultUnit: "medium",
    unitWeights: { g: 1, medium: 120, pepper: 120, cup: 92 }
  },

  // --- COMMON MEALS & PREPARED DISHES ---
  {
    id: "cheeseburger",
    name: "Classic Cheeseburger",
    aliases: ["cheeseburger", "burger", "beef burger", "quarter pounder", "big mac"],
    category: "prepared",
    per100g: { calories: 260, protein: 14, carbs: 24, fat: 12, fiber: 1.5 },
    defaultUnit: "burger",
    unitWeights: { burger: 220, piece: 220, portion: 220 }
  },
  {
    id: "french_fries",
    name: "French Fries",
    aliases: ["fries", "french fries", "chips", "potato fries"],
    category: "prepared",
    per100g: { calories: 312, protein: 3.4, carbs: 41, fat: 15, fiber: 3.8 },
    defaultUnit: "medium",
    unitWeights: { medium: 117, small: 75, large: 150, portion: 117, cup: 80 }
  },
  {
    id: "pizza_slice",
    name: "Pizza (Cheese / Pepperoni)",
    aliases: ["pizza", "slice of pizza", "pepperoni pizza", "cheese pizza"],
    category: "prepared",
    per100g: { calories: 266, protein: 11, carbs: 33, fat: 10, fiber: 2.3 },
    defaultUnit: "slice",
    unitWeights: { slice: 107, slices: 107, piece: 107 }
  },
  {
    id: "chicken_shawarma_wrap",
    name: "Chicken Shawarma Wrap",
    aliases: ["shawarma", "chicken shawarma", "shawarma wrap", "doner kebab wrap"],
    category: "prepared",
    per100g: { calories: 210, protein: 12, carbs: 22, fat: 8.5, fiber: 1.8 },
    defaultUnit: "wrap",
    unitWeights: { wrap: 300, sandwich: 300 }
  },
  {
    id: "burrito",
    name: "Chicken or Beef Burrito",
    aliases: ["burrito", "chicken burrito", "beef burrito"],
    category: "prepared",
    per100g: { calories: 205, protein: 10.5, carbs: 24, fat: 7.5, fiber: 3.2 },
    defaultUnit: "burrito",
    unitWeights: { burrito: 350, wrap: 350 }
  },
  {
    id: "caesar_salad_chicken",
    name: "Chicken Caesar Salad (with dressing & croutons)",
    aliases: ["caesar salad", "chicken caesar salad", "caesar"],
    category: "prepared",
    per100g: { calories: 155, protein: 9.5, carbs: 6.5, fat: 10.5, fiber: 1.6 },
    defaultUnit: "bowl",
    unitWeights: { bowl: 300, plate: 350 }
  },

  // --- BEVERAGES & CONDIMENTS ---
  {
    id: "coffee_black",
    name: "Black Coffee",
    aliases: ["coffee", "black coffee", "espresso", "americano"],
    category: "beverages",
    per100g: { calories: 2, protein: 0.1, carbs: 0, fat: 0, fiber: 0 },
    defaultUnit: "cup",
    unitWeights: { cup: 240, mug: 300, shot: 30 }
  },
  {
    id: "latte",
    name: "Café Latte (Whole Milk)",
    aliases: ["latte", "cappuccino", "cafe latte", "coffee with milk"],
    category: "beverages",
    per100g: { calories: 55, protein: 3, carbs: 4.8, fat: 2.8, fiber: 0 },
    defaultUnit: "cup",
    unitWeights: { cup: 300, mug: 350 }
  },
  {
    id: "orange_juice",
    name: "Orange Juice (Fresh)",
    aliases: ["orange juice", "oj", "fruit juice"],
    category: "beverages",
    per100g: { calories: 45, protein: 0.7, carbs: 10.4, fat: 0.2, fiber: 0.2 },
    defaultUnit: "glass",
    unitWeights: { glass: 250, cup: 240 }
  },
  {
    id: "soda_regular",
    name: "Regular Soda (Cola / Sprite)",
    aliases: ["soda", "coke", "coca cola", "pepsi", "sprite"],
    category: "beverages",
    per100g: { calories: 39, protein: 0, carbs: 10.2, fat: 0, fiber: 0 },
    defaultUnit: "can",
    unitWeights: { can: 355, bottle: 500, glass: 250 }
  },
  {
    id: "soda_diet",
    name: "Diet Soda / Zero Sugar Soda",
    aliases: ["diet coke", "coke zero", "diet soda", "pepsi max", "zero sugar"],
    category: "beverages",
    per100g: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 },
    defaultUnit: "can",
    unitWeights: { can: 355, bottle: 500, glass: 250 }
  },
  {
    id: "honey",
    name: "Pure Honey",
    aliases: ["honey"],
    category: "condiments",
    per100g: { calories: 304, protein: 0.3, carbs: 82.4, fat: 0, fiber: 0.2 },
    defaultUnit: "tbsp",
    unitWeights: { tbsp: 21, tablespoon: 21, tsp: 7, teaspoon: 7 }
  }
];

if (typeof window !== "undefined") {
  window.FOOD_DATABASE = FOOD_DATABASE;
}
