// Curated Nutritional Recipes for BBH.FIT Meal Planner, Smart Balancer & Swapper

const RECIPE_DATABASE = [
  // =================== BREAKFAST (11 Meals) ===================
  {
    id: "bf_1",
    title: "Power Protein Oatmeal Bowl",
    category: "breakfast",
    diets: ["high-protein", "balanced", "vegetarian"],
    calories: 420,
    protein: 34,
    carbs: 52,
    fat: 9,
    fiber: 8,
    prepTime: "5 mins",
    cookTime: "5 mins",
    imageEmoji: "🥣",
    ingredients: [
      { name: "Rolled Oats", amount: "60g", calories: 227 },
      { name: "Whey Protein Powder (Vanilla)", amount: "1 scoop (32g)", calories: 120 },
      { name: "Fresh Blueberries", amount: "1/2 cup (75g)", calories: 43 },
      { name: "Cinnamon & Honey drizzle", amount: "1 tsp (7g)", calories: 21 },
      { name: "Water / Unsweetened Almond Milk", amount: "1 cup (240ml)", calories: 9 }
    ],
    instructions: "Cook oats with water or almond milk until creamy. Remove from heat, stir in whey protein and cinnamon, and top with fresh blueberries."
  },
  {
    id: "bf_2",
    title: "Avocado & Poached Eggs on Sourdough",
    category: "breakfast",
    diets: ["balanced", "mediterranean", "vegetarian"],
    calories: 410,
    protein: 19,
    carbs: 32,
    fat: 23,
    fiber: 7,
    prepTime: "8 mins",
    cookTime: "5 mins",
    imageEmoji: "🥑",
    ingredients: [
      { name: "Whole Grain Sourdough Toast", amount: "1 thick slice (45g)", calories: 115 },
      { name: "Eggs (Poached or Boiled)", amount: "2 large eggs (100g)", calories: 143 },
      { name: "Ripe Avocado", amount: "1/2 medium (80g)", calories: 128 },
      { name: "Chili flakes, lemon juice & sea salt", amount: "pinch", calories: 5 },
      { name: "Cherry Tomatoes", amount: "4 pieces (40g)", calories: 19 }
    ],
    instructions: "Toast bread until golden. Mash avocado with lemon juice, salt, and pepper. Spread on toast, top with poached eggs and chili flakes."
  },
  {
    id: "bf_3",
    title: "Keto Smoked Salmon & Cream Cheese Scramble",
    category: "breakfast",
    diets: ["keto", "high-protein", "low-carb"],
    calories: 440,
    protein: 32,
    carbs: 3,
    fat: 33,
    fiber: 0.5,
    prepTime: "5 mins",
    cookTime: "5 mins",
    imageEmoji: "🍳",
    ingredients: [
      { name: "Whole Eggs", amount: "3 large eggs", calories: 215 },
      { name: "Smoked Atlantic Salmon", amount: "60g", calories: 105 },
      { name: "Cream Cheese / Goat Cheese", amount: "2 tbsp (30g)", calories: 95 },
      { name: "Butter for pan", amount: "1 tsp (5g)", calories: 36 },
      { name: "Fresh Chives & Dill", amount: "1 tbsp", calories: 2 }
    ],
    instructions: "Whisk eggs with herbs. Melt butter over low-medium heat, gently scramble eggs until soft, fold in smoked salmon pieces and cream cheese."
  },
  {
    id: "bf_4",
    title: "Greek Yogurt Berry Crunch Parfait",
    category: "breakfast",
    diets: ["high-protein", "balanced", "mediterranean", "vegetarian"],
    calories: 360,
    protein: 28,
    carbs: 42,
    fat: 8,
    fiber: 6,
    prepTime: "4 mins",
    cookTime: "0 mins",
    imageEmoji: "🫐",
    ingredients: [
      { name: "0% Nonfat Greek Yogurt", amount: "1 cup (220g)", calories: 130 },
      { name: "Mixed Berries (Strawberries/Blueberries)", amount: "1 cup (150g)", calories: 75 },
      { name: "Low-Sugar Granola / Crushed Almonds", amount: "30g", calories: 125 },
      { name: "Pure Honey", amount: "1 tsp (7g)", calories: 21 }
    ],
    instructions: "Layer Greek yogurt, fresh berries, and crispy almonds or granola in a bowl. Drizzle lightly with honey."
  },
  {
    id: "bf_5",
    title: "Vegan Tofu Scramble & Roasted Veggies",
    category: "breakfast",
    diets: ["vegan", "vegetarian", "low-carb", "high-protein"],
    calories: 340,
    protein: 24,
    carbs: 18,
    fat: 19,
    fiber: 6,
    prepTime: "5 mins",
    cookTime: "8 mins",
    imageEmoji: "🌱",
    ingredients: [
      { name: "Firm Tofu (Crumbled)", amount: "180g", calories: 150 },
      { name: "Baby Spinach & Mushrooms", amount: "1 cup (80g)", calories: 28 },
      { name: "Nutritional Yeast & Turmeric", amount: "1 tbsp (10g)", calories: 40 },
      { name: "Olive Oil", amount: "1 tbsp (14g)", calories: 119 }
    ],
    instructions: "Crumble tofu into hot skillet with olive oil, turmeric, and nutritional yeast for savory golden color. Toss in baby spinach and sliced mushrooms."
  },
  {
    id: "bf_6",
    title: "Zero-Carb Egg White & Turkey Spinach Omelette",
    category: "breakfast",
    diets: ["high-protein", "low-carb", "keto"],
    calories: 270,
    protein: 42,
    carbs: 4,
    fat: 8,
    fiber: 2,
    prepTime: "4 mins",
    cookTime: "6 mins",
    imageEmoji: "🥚",
    ingredients: [
      { name: "Liquid Egg Whites", amount: "200g (6 whites)", calories: 104 },
      { name: "Whole Egg", amount: "1 large egg", calories: 72 },
      { name: "Smoked Turkey Breast", amount: "60g", calories: 75 },
      { name: "Baby Spinach & Bell Pepper", amount: "1 cup (70g)", calories: 19 }
    ],
    instructions: "Whisk egg whites with 1 whole egg. Pour into non-stick skillet with sautéed spinach and diced turkey breast. Fold and serve hot."
  },
  {
    id: "bf_7",
    title: "High-Protein Cottage Cheese & Cucumber Plate",
    category: "breakfast",
    diets: ["high-protein", "low-carb", "mediterranean", "vegetarian"],
    calories: 310,
    protein: 32,
    carbs: 11,
    fat: 14,
    fiber: 3,
    prepTime: "4 mins",
    cookTime: "0 mins",
    imageEmoji: "🧀",
    ingredients: [
      { name: "Low-Fat Cottage Cheese (Quraish / Areesh)", amount: "220g", calories: 185 },
      { name: "Cucumber & Fresh Tomatoes", amount: "150g", calories: 25 },
      { name: "Extra Virgin Olive Oil & Za'atar", amount: "2 tsp (9g)", calories: 80 },
      { name: "Hard Boiled Egg", amount: "1/2 egg (optional) or Olives", calories: 20 }
    ],
    instructions: "Plate cottage cheese, drizzle with olive oil and za'atar, and serve with fresh sliced cucumbers and tomatoes."
  },
  {
    id: "bf_8",
    title: "Protein Banana Pancakes (3-Ingredient)",
    category: "breakfast",
    diets: ["high-protein", "balanced", "vegetarian"],
    calories: 385,
    protein: 31,
    carbs: 44,
    fat: 9,
    fiber: 5,
    prepTime: "5 mins",
    cookTime: "7 mins",
    imageEmoji: "🥞",
    ingredients: [
      { name: "Ripe Banana (Mashed)", amount: "1 medium (118g)", calories: 105 },
      { name: "Whole Eggs", amount: "2 large eggs", calories: 143 },
      { name: "Whey or Casein Protein", amount: "1 scoop (30g)", calories: 115 },
      { name: "Cinnamon & Baking Powder", amount: "1/2 tsp", calories: 2 }
    ],
    instructions: "Mash banana thoroughly, whisk in eggs and protein powder until smooth. Cook small pancakes on medium-low heat 2 mins per side."
  },
  {
    id: "bf_9",
    title: "Shakshuka Baked Eggs in Spiced Tomato Sauce",
    category: "breakfast",
    diets: ["mediterranean", "low-carb", "high-protein", "vegetarian"],
    calories: 350,
    protein: 23,
    carbs: 19,
    fat: 20,
    fiber: 5,
    prepTime: "5 mins",
    cookTime: "12 mins",
    imageEmoji: "🍅",
    ingredients: [
      { name: "Eggs", amount: "3 large eggs", calories: 215 },
      { name: "Crushed Tomatoes, Onion & Peppers", amount: "1 cup (220g)", calories: 65 },
      { name: "Olive Oil", amount: "1 tsp (5ml)", calories: 44 },
      { name: "Crumbled Feta Cheese", amount: "15g", calories: 36 }
    ],
    instructions: "Simmer crushed tomatoes with cumin, paprika, garlic, and peppers. Crack 3 eggs into wells, cover until whites set, top with feta."
  },
  {
    id: "bf_10",
    title: "Fava Beans (Ful Medames) & Boiled Eggs Bowl",
    category: "breakfast",
    diets: ["mediterranean", "high-protein", "balanced"],
    calories: 430,
    protein: 28,
    carbs: 46,
    fat: 14,
    fiber: 13,
    prepTime: "5 mins",
    cookTime: "5 mins",
    imageEmoji: "🫘",
    ingredients: [
      { name: "Cooked Fava Beans (Ful)", amount: "1 cup (180g)", calories: 198 },
      { name: "Boiled Eggs", amount: "2 large eggs", calories: 143 },
      { name: "Extra Virgin Olive Oil & Lemon", amount: "1.5 tsp (7g)", calories: 62 },
      { name: "Diced Tomatoes, Parsley & Cumin", amount: "1/2 cup", calories: 27 }
    ],
    instructions: "Warm fava beans with cumin and lemon juice. Top with olive oil, diced tomatoes, parsley, and sliced boiled eggs."
  },
  {
    id: "bf_11",
    title: "Chia Seed & Almond Milk Matcha Pudding",
    category: "breakfast",
    diets: ["vegan", "vegetarian", "keto", "low-carb"],
    calories: 320,
    protein: 12,
    carbs: 16,
    fat: 22,
    fiber: 12,
    prepTime: "5 mins",
    cookTime: "0 mins",
    imageEmoji: "🍵",
    ingredients: [
      { name: "Chia Seeds", amount: "3 tbsp (36g)", calories: 175 },
      { name: "Unsweetened Almond Milk", amount: "1 cup (240ml)", calories: 36 },
      { name: "Plant Protein Powder", amount: "1/2 scoop (15g)", calories: 58 },
      { name: "Toasted Coconut / Almonds", amount: "1 tbsp (10g)", calories: 51 }
    ],
    instructions: "Whisk chia seeds, almond milk, matcha, and protein powder. Chill overnight and top with toasted almonds."
  },

  // =================== LUNCH (11 Meals) ===================
  {
    id: "lu_1",
    title: "Mediterranean Grilled Chicken & Quinoa Bowl",
    category: "lunch",
    diets: ["high-protein", "balanced", "mediterranean"],
    calories: 540,
    protein: 48,
    carbs: 52,
    fat: 14,
    fiber: 7,
    prepTime: "10 mins",
    cookTime: "12 mins",
    imageEmoji: "🥗",
    ingredients: [
      { name: "Grilled Chicken Breast", amount: "180g", calories: 297 },
      { name: "Cooked Quinoa", amount: "3/4 cup (140g)", calories: 168 },
      { name: "Cucumber & Cherry Tomatoes", amount: "1 cup diced (120g)", calories: 25 },
      { name: "Kalamata Olives", amount: "5 olives (20g)", calories: 35 },
      { name: "Extra Virgin Olive Oil & Lemon", amount: "1 tsp (5ml)", calories: 44 }
    ],
    instructions: "Season chicken with oregano and garlic; grill until juicy (165°F). Assemble bowl with fluffy quinoa, sliced cucumbers, tomatoes, olives, and sliced chicken. Squeeze lemon."
  },
  {
    id: "lu_2",
    title: "Salmon, Avocado & Brown Rice Power Bowl",
    category: "lunch",
    diets: ["balanced", "mediterranean", "high-protein"],
    calories: 580,
    protein: 42,
    carbs: 48,
    fat: 23,
    fiber: 8,
    prepTime: "8 mins",
    cookTime: "10 mins",
    imageEmoji: "🍣",
    ingredients: [
      { name: "Pan-Seared Salmon Fillet", amount: "160g", calories: 332 },
      { name: "Cooked Brown Rice", amount: "3/4 cup (145g)", calories: 178 },
      { name: "Fresh Avocado", amount: "1/4 fruit (40g)", calories: 64 },
      { name: "Steamed Edamame", amount: "1/4 cup (40g)", calories: 48 },
      { name: "Low-Sodium Soy Sauce & Sesame Seeds", amount: "1 tbsp", calories: 20 }
    ],
    instructions: "Sear salmon skin-side down for 5 mins, flip for 3 mins. Place over brown rice with avocado slices, edamame, and drizzle light soy sauce."
  },
  {
    id: "lu_3",
    title: "Keto Double Turkey & Bacon Lettuce Wraps",
    category: "lunch",
    diets: ["keto", "low-carb", "high-protein"],
    calories: 490,
    protein: 45,
    carbs: 5,
    fat: 32,
    fiber: 2,
    prepTime: "6 mins",
    cookTime: "5 mins",
    imageEmoji: "🥬",
    ingredients: [
      { name: "Roasted Turkey Breast Slices", amount: "180g", calories: 243 },
      { name: "Crispy Turkey/Pork Bacon", amount: "2 strips (25g)", calories: 95 },
      { name: "Cheddar Cheese Slices", amount: "30g", calories: 120 },
      { name: "Crisp Romaine / Butterhead Lettuce Leaves", amount: "4 large leaves", calories: 10 },
      { name: "Dijon Mustard or Mayo", amount: "1 tbsp (15g)", calories: 50 }
    ],
    instructions: "Lay out wide lettuce leaves. Layer deli turkey, crisp bacon, cheddar slice, and touch of mustard. Roll tightly into crunchy wraps."
  },
  {
    id: "lu_4",
    title: "Fiesta Black Bean & Tofu Burrito Bowl",
    category: "lunch",
    diets: ["vegan", "vegetarian", "balanced"],
    calories: 510,
    protein: 26,
    carbs: 72,
    fat: 14,
    fiber: 15,
    prepTime: "10 mins",
    cookTime: "10 mins",
    imageEmoji: "🌯",
    ingredients: [
      { name: "Black Beans (Rinsed)", amount: "3/4 cup (130g)", calories: 170 },
      { name: "Spiced Sautéed Tofu Cubes", amount: "140g", calories: 125 },
      { name: "Jasmine White Rice", amount: "1/2 cup (80g)", calories: 105 },
      { name: "Corn & Roasted Red Bell Peppers", amount: "1/2 cup (75g)", calories: 60 },
      { name: "Fresh Salsa & Guacamole", amount: "2 tbsp each (50g)", calories: 65 }
    ],
    instructions: "Sauté tofu with cumin and paprika. Build bowl with rice, black beans, warm corn, peppers, tofu, and top with chunky fresh salsa."
  },
  {
    id: "lu_5",
    title: "Low-Carb Shish Tawook Skewers & Fattoush Salad",
    category: "lunch",
    diets: ["high-protein", "low-carb", "mediterranean"],
    calories: 390,
    protein: 48,
    carbs: 11,
    fat: 16,
    fiber: 4,
    prepTime: "10 mins",
    cookTime: "12 mins",
    imageEmoji: "🍢",
    ingredients: [
      { name: "Marinated Chicken Breast Cubes", amount: "200g", calories: 310 },
      { name: "Crisp Lettuce, Cucumber, Radish & Tomato", amount: "2 cups (180g)", calories: 35 },
      { name: "Sumac, Lemon & Olive Oil Dressing", amount: "1 tsp (5ml)", calories: 45 }
    ],
    instructions: "Grill marinated yogurt-garlic chicken skewers until charred. Serve over crunchy sumac garden salad (skip pita chips for low-carb balance)."
  },
  {
    id: "lu_6",
    title: "Zero-Mayo Tuna, Avocado & Chickpea Salad",
    category: "lunch",
    diets: ["high-protein", "mediterranean", "low-carb"],
    calories: 375,
    protein: 42,
    carbs: 16,
    fat: 15,
    fiber: 6,
    prepTime: "6 mins",
    cookTime: "0 mins",
    imageEmoji: "🐟",
    ingredients: [
      { name: "Canned Tuna in Water (Drained)", amount: "1 can (150g)", calories: 174 },
      { name: "Mashed Avocado", amount: "1/2 small (70g)", calories: 112 },
      { name: "Chickpeas (Rinsed)", amount: "1/4 cup (40g)", calories: 65 },
      { name: "Diced Red Onion, Celery & Lemon", amount: "1/2 cup", calories: 24 }
    ],
    instructions: "Mash avocado with lemon juice and Dijon mustard. Toss gently with drained tuna, chickpeas, celery, and red onion."
  },
  {
    id: "lu_7",
    title: "High-Protein Beef Kofta with Cauliflower Rice",
    category: "lunch",
    diets: ["high-protein", "low-carb", "keto"],
    calories: 440,
    protein: 43,
    carbs: 9,
    fat: 25,
    fiber: 4,
    prepTime: "8 mins",
    cookTime: "12 mins",
    imageEmoji: "🥩",
    ingredients: [
      { name: "Lean Beef Kofta (90/10)", amount: "170g", calories: 345 },
      { name: "Roasted Cauliflower Rice with Herbs", amount: "1.5 cups (180g)", calories: 55 },
      { name: "Greek Yogurt Mint Sauce (Tzatziki)", amount: "2 tbsp (40g)", calories: 40 }
    ],
    instructions: "Grill spiced lean beef kofta skewers. Serve over fluffy sautéed cauliflower rice with refreshing cucumber-mint yogurt dip."
  },
  {
    id: "lu_8",
    title: "Ultra-Lean Shrimp & Zucchini Noodles Stir-Fry",
    category: "lunch",
    diets: ["high-protein", "low-carb", "mediterranean"],
    calories: 295,
    protein: 41,
    carbs: 11,
    fat: 9,
    fiber: 3,
    prepTime: "8 mins",
    cookTime: "7 mins",
    imageEmoji: "🍤",
    ingredients: [
      { name: "Large Shrimp / Prawns (Peeled)", amount: "200g", calories: 198 },
      { name: "Spiralized Zucchini Noodles", amount: "2 cups (220g)", calories: 38 },
      { name: "Garlic, Chili Flakes & Olive Oil", amount: "1 tsp (5ml)", calories: 45 },
      { name: "Soy Sauce & Fresh Lemon", amount: "1 tbsp", calories: 14 }
    ],
    instructions: "Sauté garlic and shrimp in olive oil for 3 mins until pink. Toss zucchini noodles for 2 mins so they stay crisp-tender."
  },
  {
    id: "lu_9",
    title: "Grilled Chicken Pesto Whole-Wheat Wrap",
    category: "lunch",
    diets: ["balanced", "high-protein"],
    calories: 520,
    protein: 44,
    carbs: 42,
    fat: 19,
    fiber: 6,
    prepTime: "5 mins",
    cookTime: "6 mins",
    imageEmoji: "🌯",
    ingredients: [
      { name: "Grilled Chicken Breast Strips", amount: "160g", calories: 264 },
      { name: "Whole Wheat Tortilla Wrap", amount: "1 large (60g)", calories: 175 },
      { name: "Basil Pesto", amount: "1 tbsp (15g)", calories: 68 },
      { name: "Baby Spinach & Sliced Tomato", amount: "1 cup", calories: 13 }
    ],
    instructions: "Spread pesto on whole wheat tortilla, layer warm chicken breast, spinach, and tomato. Roll tightly and lightly toast on pan."
  },
  {
    id: "lu_10",
    title: "Teriyaki Chicken & Steamed Jasmine Rice Bowl",
    category: "lunch",
    diets: ["balanced", "high-protein"],
    calories: 560,
    protein: 43,
    carbs: 68,
    fat: 11,
    fiber: 4,
    prepTime: "8 mins",
    cookTime: "10 mins",
    imageEmoji: "🍚",
    ingredients: [
      { name: "Skinless Chicken Breast", amount: "170g", calories: 280 },
      { name: "Steamed Jasmine White Rice", amount: "1 cup (160g)", calories: 208 },
      { name: "Steamed Broccoli & Carrots", amount: "1 cup (100g)", calories: 38 },
      { name: "Light Teriyaki Glaze", amount: "1.5 tbsp (25g)", calories: 34 }
    ],
    instructions: "Pan-sear diced chicken breast and glaze with light teriyaki sauce. Serve alongside steamed broccoli and warm jasmine rice."
  },
  {
    id: "lu_11",
    title: "Mediterranean Chickpea, Feta & Avocado Salad",
    category: "lunch",
    diets: ["vegetarian", "mediterranean", "balanced"],
    calories: 450,
    protein: 18,
    carbs: 44,
    fat: 23,
    fiber: 12,
    prepTime: "7 mins",
    cookTime: "0 mins",
    imageEmoji: "🥙",
    ingredients: [
      { name: "Cooked Chickpeas", amount: "3/4 cup (125g)", calories: 205 },
      { name: "Crumbled Feta Cheese", amount: "35g", calories: 92 },
      { name: "Diced Avocado", amount: "1/3 fruit (50g)", calories: 80 },
      { name: "Cucumber, Tomato, Red Onion & Lemon", amount: "1.5 cups", calories: 45 },
      { name: "Olive Oil", amount: "1/2 tsp", calories: 28 }
    ],
    instructions: "Combine chickpeas, diced cucumbers, tomatoes, red onion, avocado, and feta. Toss with lemon juice, oregano, and olive oil."
  },

  // =================== DINNER (11 Meals) ===================
  {
    id: "di_1",
    title: "Lean Sirloin Steak with Roasted Sweet Potato & Asparagus",
    category: "dinner",
    diets: ["high-protein", "balanced"],
    calories: 560,
    protein: 52,
    carbs: 38,
    fat: 19,
    fiber: 6,
    prepTime: "10 mins",
    cookTime: "15 mins",
    imageEmoji: "🥩",
    ingredients: [
      { name: "Lean Beef Sirloin Steak", amount: "200g raw / 160g cooked", calories: 340 },
      { name: "Baked Sweet Potato Wedges", amount: "150g", calories: 135 },
      { name: "Grilled Asparagus Spears", amount: "1 cup (135g)", calories: 27 },
      { name: "Olive oil spray & Garlic herb butter", amount: "1 tsp (5g)", calories: 38 }
    ],
    instructions: "Preheat skillet to high. Sear steak 3-4 mins per side for medium-rare, rest 5 mins. Serve with oven-roasted sweet potato wedges and tender asparagus."
  },
  {
    id: "di_2",
    title: "Crispy Air-Fried Chicken Breast with Broccoli Mash",
    category: "dinner",
    diets: ["high-protein", "low-carb", "keto"],
    calories: 480,
    protein: 56,
    carbs: 12,
    fat: 22,
    fiber: 5,
    prepTime: "8 mins",
    cookTime: "15 mins",
    imageEmoji: "🍗",
    ingredients: [
      { name: "Chicken Breast", amount: "220g", calories: 363 },
      { name: "Steamed Broccoli & Cauliflower florets", amount: "2 cups (200g)", calories: 60 },
      { name: "Parmesan Cheese (Grated)", amount: "2 tbsp (15g)", calories: 65 },
      { name: "Olive Oil for cooking", amount: "1/2 tbsp (7g)", calories: 60 }
    ],
    instructions: "Air fry or bake chicken seasoned with garlic, smoked paprika, and sea salt at 400°F (200°C) for 15 mins. Mash steamed florets with parmesan and black pepper."
  },
  {
    id: "di_3",
    title: "Baked Cod / White Fish in Mediterranean Herb Sauce",
    category: "dinner",
    diets: ["mediterranean", "high-protein", "low-carb"],
    calories: 420,
    protein: 44,
    carbs: 14,
    fat: 18,
    fiber: 4,
    prepTime: "10 mins",
    cookTime: "15 mins",
    imageEmoji: "🐟",
    ingredients: [
      { name: "Fresh Atlantic Cod Fillet", amount: "220g", calories: 185 },
      { name: "Crushed Tomatoes & Garlic sauce", amount: "1/2 cup (120g)", calories: 45 },
      { name: "Extra Virgin Olive Oil", amount: "1 tbsp (14g)", calories: 119 },
      { name: "Zucchini Noodles / Roasted Veggies", amount: "1.5 cups (150g)", calories: 35 },
      { name: "Kalamata Olives & Capers", amount: "1 tbsp", calories: 36 }
    ],
    instructions: "Place cod fillets in baking dish with crushed tomatoes, garlic, capers, olives, and olive oil. Bake at 375°F (190°C) for 15 mins until flaky. Serve over warm zucchini noodles."
  },
  {
    id: "di_4",
    title: "Lentil, Spinach & Chickpea Coconut Curry",
    category: "dinner",
    diets: ["vegan", "vegetarian", "balanced"],
    calories: 490,
    protein: 21,
    carbs: 64,
    fat: 16,
    fiber: 14,
    prepTime: "10 mins",
    cookTime: "20 mins",
    imageEmoji: "🍛",
    ingredients: [
      { name: "Cooked Brown Lentils & Chickpeas", amount: "1 cup (180g)", calories: 230 },
      { name: "Light Coconut Milk", amount: "1/2 cup (120ml)", calories: 75 },
      { name: "Baby Spinach", amount: "2 cups (60g)", calories: 14 },
      { name: "Basmati Rice (Cooked)", amount: "1/2 cup (80g)", calories: 105 },
      { name: "Curry Spices, Ginger, Garlic", amount: "1 tbsp", calories: 20 },
      { name: "Olive oil", amount: "1 tsp (5g)", calories: 45 }
    ],
    instructions: "Sauté ginger, garlic, and curry paste in oil. Stir in lentils, chickpeas, and coconut milk; simmer for 10 minutes. Stir in fresh spinach until wilted. Serve with basmati rice."
  },
  {
    id: "di_5",
    title: "Ultra-Lean Herb Grilled Tilapia & Green Beans",
    category: "dinner",
    diets: ["high-protein", "low-carb", "mediterranean"],
    calories: 310,
    protein: 47,
    carbs: 10,
    fat: 8,
    fiber: 4,
    prepTime: "6 mins",
    cookTime: "10 mins",
    imageEmoji: "🐠",
    ingredients: [
      { name: "Tilapia or Sea Bass Fillet", amount: "220g", calories: 220 },
      { name: "Steamed Green Beans", amount: "1.5 cups (160g)", calories: 50 },
      { name: "Lemon, Garlic & Olive Oil Brush", amount: "1 tsp (4.5g)", calories: 40 }
    ],
    instructions: "Bake or pan-grill tilapia brushed with lemon, garlic, and herbs for 8-10 minutes. Pair with crisp steamed green beans."
  },
  {
    id: "di_6",
    title: "Zero-Carb Grilled Chicken Caesar Salad (Light Dressing)",
    category: "dinner",
    diets: ["high-protein", "low-carb", "keto"],
    calories: 380,
    protein: 52,
    carbs: 6,
    fat: 16,
    fiber: 3,
    prepTime: "8 mins",
    cookTime: "10 mins",
    imageEmoji: "🥗",
    ingredients: [
      { name: "Sliced Grilled Chicken Breast", amount: "200g", calories: 330 },
      { name: "Crisp Romaine Lettuce", amount: "3 cups (120g)", calories: 20 },
      { name: "Greek Yogurt Light Caesar Dressing", amount: "2 tbsp (30g)", calories: 30 }
    ],
    instructions: "Toss chopped romaine with light Greek yogurt Caesar dressing, top with sliced warm chicken breast and cracked black pepper."
  },
  {
    id: "di_7",
    title: "Lemon Garlic Salmon with Roasted Brussels Sprouts",
    category: "dinner",
    diets: ["keto", "low-carb", "high-protein", "mediterranean"],
    calories: 495,
    protein: 41,
    carbs: 11,
    fat: 31,
    fiber: 5,
    prepTime: "8 mins",
    cookTime: "15 mins",
    imageEmoji: "🍋",
    ingredients: [
      { name: "Atlantic Salmon Fillet", amount: "180g", calories: 374 },
      { name: "Roasted Brussels Sprouts", amount: "1.5 cups (140g)", calories: 61 },
      { name: "Olive Oil & Lemon Butter", amount: "1.5 tsp (7g)", calories: 60 }
    ],
    instructions: "Roast halved Brussels sprouts and seasoned salmon on a single sheet pan at 400°F for 14 minutes. Finish with fresh lemon juice."
  },
  {
    id: "di_8",
    title: "Turkey Meatballs & Zucchini Marinara",
    category: "dinner",
    diets: ["high-protein", "low-carb", "balanced"],
    calories: 390,
    protein: 45,
    carbs: 16,
    fat: 15,
    fiber: 5,
    prepTime: "10 mins",
    cookTime: "15 mins",
    imageEmoji: "🍝",
    ingredients: [
      { name: "Lean Ground Turkey Meatballs", amount: "180g", calories: 265 },
      { name: "Low-Sugar Tomato Marinara Sauce", amount: "1/2 cup (125g)", calories: 65 },
      { name: "Zucchini Noodles (Zoodles)", amount: "2 cups (220g)", calories: 38 },
      { name: "Grated Parmesan", amount: "1 tbsp (7g)", calories: 22 }
    ],
    instructions: "Bake turkey meatballs until browned, simmer in marinara sauce, and serve over warm spiralized zucchini noodles."
  },
  {
    id: "di_9",
    title: "Balsamic Beef & Broccoli Stir-Fry",
    category: "dinner",
    diets: ["high-protein", "low-carb", "balanced"],
    calories: 455,
    protein: 44,
    carbs: 18,
    fat: 22,
    fiber: 5,
    prepTime: "8 mins",
    cookTime: "10 mins",
    imageEmoji: "🥦",
    ingredients: [
      { name: "Sliced Lean Flank Steak", amount: "180g", calories: 335 },
      { name: "Fresh Broccoli Florets", amount: "2 cups (180g)", calories: 62 },
      { name: "Soy Sauce, Garlic & Ginger", amount: "1.5 tbsp", calories: 18 },
      { name: "Sesame Oil", amount: "1 tsp (4.5g)", calories: 40 }
    ],
    instructions: "Flash-sear flank steak strips in hot wok with sesame oil, garlic, and ginger. Toss in steamed broccoli and soy glaze."
  },
  {
    id: "di_10",
    title: "Baked Chicken Thighs & Roasted Mediterranean Veggies",
    category: "dinner",
    diets: ["keto", "low-carb", "mediterranean", "high-protein"],
    calories: 510,
    protein: 43,
    carbs: 14,
    fat: 30,
    fiber: 4,
    prepTime: "8 mins",
    cookTime: "22 mins",
    imageEmoji: "🍗",
    ingredients: [
      { name: "Boneless Skinless Chicken Thighs", amount: "200g", calories: 418 },
      { name: "Bell Peppers, Zucchini & Red Onion", amount: "1.5 cups (160g)", calories: 48 },
      { name: "Olive Oil & Oregano", amount: "1 tsp (5ml)", calories: 44 }
    ],
    instructions: "Toss chicken thighs and chopped veggies in olive oil, oregano, and garlic. Roast at 410°F for 22 minutes until juicy and caramelized."
  },
  {
    id: "di_11",
    title: "High-Protein Edamame, Tofu & Sesame Broccoli Bowl",
    category: "dinner",
    diets: ["vegan", "vegetarian", "low-carb", "high-protein"],
    calories: 395,
    protein: 32,
    carbs: 22,
    fat: 19,
    fiber: 9,
    prepTime: "8 mins",
    cookTime: "10 mins",
    imageEmoji: "🥢",
    ingredients: [
      { name: "Crispy Pan-Seared Tofu", amount: "180g", calories: 150 },
      { name: "Shelled Edamame", amount: "3/4 cup (115g)", calories: 140 },
      { name: "Steamed Broccoli", amount: "1.5 cups (135g)", calories: 45 },
      { name: "Sesame Soy Dressing", amount: "1 tbsp", calories: 60 }
    ],
    instructions: "Crisp cubed tofu in skillet. Combine with warm shelled edamame, steamed broccoli, and sesame soy dressing."
  },

  // =================== SNACKS (11 Meals) ===================
  {
    id: "sn_1",
    title: "Greek Yogurt & Raw Almonds Power Cup",
    category: "snack",
    diets: ["high-protein", "keto", "balanced", "mediterranean", "vegetarian"],
    calories: 220,
    protein: 19,
    carbs: 9,
    fat: 12,
    fiber: 3,
    prepTime: "2 mins",
    cookTime: "0 mins",
    imageEmoji: "🥜",
    ingredients: [
      { name: "0% Greek Yogurt", amount: "150g", calories: 88 },
      { name: "Raw Whole Almonds", amount: "15 nuts (18g)", calories: 105 },
      { name: "Dash of Cinnamon", amount: "pinch", calories: 2 }
    ],
    instructions: "Mix Greek yogurt with cinnamon, top with crunchy almonds for sustained satiety and steady energy."
  },
  {
    id: "sn_2",
    title: "Apple Slices with Natural Peanut Butter",
    category: "snack",
    diets: ["balanced", "vegan", "vegetarian"],
    calories: 215,
    protein: 5,
    carbs: 27,
    fat: 11,
    fiber: 5,
    prepTime: "2 mins",
    cookTime: "0 mins",
    imageEmoji: "🍏",
    ingredients: [
      { name: "Crisp Red or Green Apple", amount: "1 medium (160g)", calories: 83 },
      { name: "Natural Peanut Butter (No added sugar)", amount: "1 tbsp (16g)", calories: 94 },
      { name: "Chia seeds (optional)", amount: "1 tsp (4g)", calories: 20 }
    ],
    instructions: "Slice apple thinly and dip directly into creamy peanut butter. Great balance of slow-digesting carbs and healthy fats."
  },
  {
    id: "sn_3",
    title: "Two Boiled Eggs with Sea Salt & Paprika",
    category: "snack",
    diets: ["high-protein", "keto", "low-carb", "mediterranean", "vegetarian"],
    calories: 145,
    protein: 13,
    carbs: 1,
    fat: 10,
    fiber: 0,
    prepTime: "1 min",
    cookTime: "0 mins",
    imageEmoji: "🥚",
    ingredients: [
      { name: "Hard Boiled Large Eggs", amount: "2 eggs (100g)", calories: 143 },
      { name: "Flaky sea salt & smoked paprika", amount: "pinch", calories: 2 }
    ],
    instructions: "Peel eggs, cut in half, dust with sea salt and smoked paprika. Simple, highly bioavailable protein."
  },
  {
    id: "sn_4",
    title: "Whey Protein & Banana Quick Shake",
    category: "snack",
    diets: ["high-protein", "balanced", "vegetarian"],
    calories: 240,
    protein: 26,
    carbs: 29,
    fat: 2.5,
    fiber: 3,
    prepTime: "2 mins",
    cookTime: "0 mins",
    imageEmoji: "🥤",
    ingredients: [
      { name: "Whey Protein Powder", amount: "1 scoop (30g)", calories: 115 },
      { name: "Ripe Banana", amount: "1 medium (115g)", calories: 102 },
      { name: "Ice & Cold Water / Almond Milk", amount: "1.5 cups", calories: 15 }
    ],
    instructions: "Blend whey protein, sliced banana, and cold ice water for 30 seconds until frothy."
  },
  {
    id: "sn_5",
    title: "Pure Whey Isolate Shake (Ultra Low-Carb)",
    category: "snack",
    diets: ["high-protein", "low-carb", "keto", "vegetarian"],
    calories: 125,
    protein: 27,
    carbs: 2,
    fat: 1,
    fiber: 0,
    prepTime: "1 min",
    cookTime: "0 mins",
    imageEmoji: "💪",
    ingredients: [
      { name: "Whey Protein Isolate", amount: "1 scoop (32g)", calories: 120 },
      { name: "Cold Water & Ice", amount: "300ml", calories: 0 }
    ],
    instructions: "Shake 1 scoop of whey isolate in cold water for instant pure protein with virtually zero carbs or fat."
  },
  {
    id: "sn_6",
    title: "Turkey & Cucumber Roll-Ups",
    category: "snack",
    diets: ["high-protein", "low-carb", "keto"],
    calories: 165,
    protein: 28,
    carbs: 3,
    fat: 4,
    fiber: 1,
    prepTime: "3 mins",
    cookTime: "0 mins",
    imageEmoji: "🥒",
    ingredients: [
      { name: "Sliced Roasted Turkey Breast", amount: "100g", calories: 135 },
      { name: "Cucumber Spears", amount: "100g", calories: 15 },
      { name: "Light Cream Cheese or Mustard", amount: "1 tbsp", calories: 15 }
    ],
    instructions: "Spread thin layer of mustard or light cream cheese on turkey slices and roll around crunchy cucumber spears."
  },
  {
    id: "sn_7",
    title: "Tuna & Lemon Lettuce Cups",
    category: "snack",
    diets: ["high-protein", "low-carb", "mediterranean"],
    calories: 155,
    protein: 29,
    carbs: 2,
    fat: 3,
    fiber: 1,
    prepTime: "3 mins",
    cookTime: "0 mins",
    imageEmoji: "🥬",
    ingredients: [
      { name: "Canned Tuna in Water", amount: "120g", calories: 139 },
      { name: "Romaine Lettuce Leaves", amount: "3 leaves", calories: 10 },
      { name: "Fresh Lemon & Black Pepper", amount: "1 tbsp", calories: 6 }
    ],
    instructions: "Drain tuna, season with fresh lemon juice and black pepper, and spoon into crisp lettuce boats."
  },
  {
    id: "sn_8",
    title: "Low-Fat Cottage Cheese & Cinnamon Cup",
    category: "snack",
    diets: ["high-protein", "low-carb", "vegetarian"],
    calories: 150,
    protein: 20,
    carbs: 7,
    fat: 4,
    fiber: 0,
    prepTime: "2 mins",
    cookTime: "0 mins",
    imageEmoji: "🥣",
    ingredients: [
      { name: "Low-Fat Cottage Cheese", amount: "180g", calories: 150 },
      { name: "Cinnamon & Stevia (optional)", amount: "pinch", calories: 0 }
    ],
    instructions: "Slow-digesting casein protein snack ideal before sleep or to boost daily protein without heavy carbs."
  },
  {
    id: "sn_9",
    title: "Roasted Edamame Sea Salt Crunch",
    category: "snack",
    diets: ["vegan", "vegetarian", "high-protein", "balanced"],
    calories: 185,
    protein: 17,
    carbs: 13,
    fat: 7,
    fiber: 7,
    prepTime: "2 mins",
    cookTime: "0 mins",
    imageEmoji: "🫛",
    ingredients: [
      { name: "Dry Roasted Edamame Beans", amount: "45g", calories: 185 }
    ],
    instructions: "Ready-to-eat crunchy roasted soybeans packed with plant protein and dietary fiber."
  },
  {
    id: "sn_10",
    title: "Handful of Walnuts & Dark Chocolate Squares",
    category: "snack",
    diets: ["keto", "low-carb", "mediterranean", "vegan", "vegetarian"],
    calories: 230,
    protein: 5,
    carbs: 8,
    fat: 20,
    fiber: 3,
    prepTime: "1 min",
    cookTime: "0 mins",
    imageEmoji: "🍫",
    ingredients: [
      { name: "Raw Walnuts", amount: "20g", calories: 131 },
      { name: "85% Dark Chocolate", amount: "18g (2 squares)", calories: 99 }
    ],
    instructions: "Pair omega-3 rich walnuts with two squares of 85% dark chocolate for healthy fats and antioxidant satisfaction."
  },
  {
    id: "sn_11",
    title: "Rice Cakes with Cottage Cheese & Strawberries",
    category: "snack",
    diets: ["balanced", "high-protein", "vegetarian"],
    calories: 195,
    protein: 14,
    carbs: 26,
    fat: 3,
    fiber: 2,
    prepTime: "3 mins",
    cookTime: "0 mins",
    imageEmoji: "🍓",
    ingredients: [
      { name: "Plain Brown Rice Cakes", amount: "2 cakes (18g)", calories: 70 },
      { name: "Low-Fat Cottage Cheese", amount: "100g", calories: 84 },
      { name: "Sliced Strawberries", amount: "120g", calories: 41 }
    ],
    instructions: "Spread cottage cheese over crisp rice cakes and top with sliced fresh strawberries."
  }
];

if (typeof window !== "undefined") {
  window.RECIPE_DATABASE = RECIPE_DATABASE;
}
