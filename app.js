/**
 * BBH.FIT - Smart Calorie, Meal & Goal Acceleration Planner
 * Core Application Engine
 */

// Default configuration & state
const DEFAULT_STATE = {
  profile: {
    name: "Alex",
    age: 28,
    gender: "male", // 'male' | 'female'
    height: 178, // in cm
    currentWeight: 82.5, // in kg
    targetWeight: 72.0, // in kg
    unitSystem: "metric", // 'metric' (kg, cm) | 'imperial' (lbs, in)
    activityLevel: 1.4, // 1.2 Sedentary, 1.375 Light, 1.55 Moderate, 1.725 Very Active, 1.9 Athlete
    goalType: "lose", // 'lose' | 'maintain' | 'gain'
    weeklyRate: 0.5, // kg per week
    dietPreference: "high-protein", // 'high-protein' | 'balanced' | 'keto' | 'mediterranean' | 'vegan' | 'low-carb'
    waterGoal: 2500, // ml
    waterCurrent: 1250, // ml
    geminiApiKey: ""
  },
  meals: [
    {
      id: "m_init_1",
      date: new Date().toISOString().split("T")[0],
      category: "breakfast",
      name: "Avocado & 2 Poached Eggs on Toast",
      calories: 410,
      protein: 19,
      carbs: 32,
      fat: 23,
      fiber: 7,
      rawDescription: "2 poached eggs, 1 slice sourdough toast, 1/2 avocado",
      time: "08:30 AM",
      ingredients: [
        { name: "Sourdough Toast", amount: "1 slice (45g)", calories: 115, protein: 4, carbs: 22, fat: 1 },
        { name: "Poached Eggs", amount: "2 large (100g)", calories: 143, protein: 13, carbs: 1, fat: 10 },
        { name: "Ripe Avocado", amount: "1/2 fruit (80g)", calories: 128, protein: 2, carbs: 7, fat: 12 },
        { name: "Black Coffee", amount: "1 cup", calories: 2, protein: 0, carbs: 0, fat: 0 }
      ]
    },
    {
      id: "m_init_2",
      date: new Date().toISOString().split("T")[0],
      category: "lunch",
      name: "Grilled Chicken Breast with Quinoa & Salad",
      calories: 520,
      protein: 46,
      carbs: 48,
      fat: 14,
      fiber: 6,
      rawDescription: "Grilled chicken breast 180g, 3/4 cup quinoa, mixed salad with 1 tsp olive oil",
      time: "01:15 PM",
      ingredients: [
        { name: "Chicken Breast", amount: "180g", calories: 297, protein: 40, carbs: 0, fat: 4 },
        { name: "Cooked Quinoa", amount: "3/4 cup (140g)", calories: 168, protein: 6, carbs: 30, fat: 3 },
        { name: "Mixed Greens & Tomatoes", amount: "1 bowl", calories: 25, protein: 1, carbs: 5, fat: 0 },
        { name: "Olive Oil", amount: "1 tsp (5ml)", calories: 44, protein: 0, carbs: 0, fat: 5 }
      ]
    }
  ],
  weightHistory: [
    { date: "2026-10-25", weight: 85.0, note: "Starting journey" },
    { date: "2026-11-01", weight: 84.2, note: "Week 1 weigh-in" },
    { date: "2026-11-08", weight: 83.4, note: "Consistent deficit" },
    { date: "2026-11-15", weight: 82.9, note: "Energy feeling great" },
    { date: "2026-11-20", weight: 82.5, note: "Today's weigh-in" }
  ],
  activeMealPlan: null,
  activeTab: "dashboard",
  simulatorDeficitOverride: null
};

class NutriAIApp {
  constructor() {
    this.state = this.loadState();
    this.chartInstance = null;
    this.mealExplorerFilter = "all";
    this.lastCustomPlate = null;
    this.init();
  }

  loadState() {
    try {
      const stored = localStorage.getItem("bbhfit_state_v1") || localStorage.getItem("nutriai_state_v1");
      if (stored) {
        const parsed = JSON.parse(stored);
        // Ensure today's date matches for fresh water/meals if new day
        const todayStr = new Date().toISOString().split("T")[0];
        return {
          ...DEFAULT_STATE,
          ...parsed,
          profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) }
        };
      }
    } catch (e) {
      console.warn("Could not load stored state, using defaults", e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  saveState() {
    try {
      localStorage.setItem("bbhfit_state_v1", JSON.stringify(this.state));
    } catch (e) {
      console.error("Failed to save state to localStorage", e);
    }
  }

  init() {
    this.bindEvents();
    this.render();
    if (!this.state.activeMealPlan) {
      this.generateMealPlan(false);
    }
    // Update Lucide icons
    setTimeout(() => {
      if (window.lucide) window.lucide.createIcons();
    }, 50);
  }

  // ==========================================
  // SCIENTIFIC NUTRITION CALCULATIONS
  // ==========================================

  getCalculations() {
    const p = this.state.profile;
    const weightKg = p.currentWeight;
    const heightCm = p.height;
    const age = p.age;

    // Mifflin-St Jeor Equation for BMR
    let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
    if (p.gender === "male") {
      bmr += 5;
    } else {
      bmr -= 161;
    }
    bmr = Math.round(bmr);

    // TDEE (Total Daily Energy Expenditure)
    const tdee = Math.round(bmr * p.activityLevel);

    // Safe Minimum Floors
    const minCaloriesFloor = p.gender === "male" ? 1500 : 1200;

    // Daily Deficit / Surplus calculation
    // 1 kg body mass ~ 7,700 kcal
    // weeklyRate (kg/week) => dailyDeficit = (weeklyRate * 7700) / 7 = weeklyRate * 1100
    const weeklyRate = p.weeklyRate || 0.5;
    const standardDailyDelta = Math.round((weeklyRate * 7700) / 7);

    // Simulator override if user is testing 'what if' in simulator tab
    const activeDailyDelta = this.state.simulatorDeficitOverride !== null 
      ? this.state.simulatorDeficitOverride 
      : standardDailyDelta;

    let targetCalories = tdee;
    let effectiveDelta = activeDailyDelta;

    if (p.goalType === "lose") {
      targetCalories = tdee - activeDailyDelta;
      if (targetCalories < minCaloriesFloor) {
        targetCalories = minCaloriesFloor;
        effectiveDelta = tdee - minCaloriesFloor;
      }
    } else if (p.goalType === "gain") {
      targetCalories = tdee + activeDailyDelta;
    } else {
      // Maintain
      targetCalories = tdee;
      effectiveDelta = 0;
    }

    // Macro distributions based on diet preference
    let proteinPct = 0.25;
    let carbsPct = 0.50;
    let fatPct = 0.25;

    switch (p.dietPreference) {
      case "high-protein":
        proteinPct = 0.30;
        carbsPct = 0.40;
        fatPct = 0.30;
        break;
      case "keto":
        proteinPct = 0.20;
        carbsPct = 0.05;
        fatPct = 0.75;
        break;
      case "low-carb":
        proteinPct = 0.30;
        carbsPct = 0.25;
        fatPct = 0.45;
        break;
      case "mediterranean":
        proteinPct = 0.25;
        carbsPct = 0.45;
        fatPct = 0.30;
        break;
      case "vegan":
        proteinPct = 0.20;
        carbsPct = 0.55;
        fatPct = 0.25;
        break;
      default: // balanced
        proteinPct = 0.25;
        carbsPct = 0.50;
        fatPct = 0.25;
        break;
    }

    const proteinGrams = Math.round((targetCalories * proteinPct) / 4);
    const carbsGrams = Math.round((targetCalories * carbsPct) / 4);
    const fatGrams = Math.round((targetCalories * fatPct) / 9);

    // Goal Timeline Estimation
    const weightDiff = Math.abs(p.currentWeight - p.targetWeight);
    const totalCaloriesNeeded = weightDiff * 7700;

    let daysToTarget = 0;
    let targetDate = new Date();
    let weeksToTarget = 0;

    if (p.goalType !== "maintain" && effectiveDelta > 0) {
      daysToTarget = Math.ceil(totalCaloriesNeeded / effectiveDelta);
      weeksToTarget = (daysToTarget / 7).toFixed(1);
      targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + daysToTarget);
    }

    // Consumed Today calculation
    const today = new Date().toISOString().split("T")[0];
    const todayMeals = this.state.meals.filter(m => m.date === today);

    const consumedCalories = todayMeals.reduce((sum, m) => sum + (m.calories || 0), 0);
    const consumedProtein = todayMeals.reduce((sum, m) => sum + (m.protein || 0), 0);
    const consumedCarbs = todayMeals.reduce((sum, m) => sum + (m.carbs || 0), 0);
    const consumedFat = todayMeals.reduce((sum, m) => sum + (m.fat || 0), 0);
    const consumedFiber = todayMeals.reduce((sum, m) => sum + (m.fiber || 0), 0);

    const remainingCalories = targetCalories - consumedCalories;
    const remainingProtein = Math.max(0, proteinGrams - consumedProtein);
    const remainingCarbs = Math.max(0, carbsGrams - consumedCarbs);
    const remainingFat = Math.max(0, fatGrams - consumedFat);

    // Signed macro deltas (negative means surplus/over-consumed)
    const macroDeltas = {
      protein: Math.round(proteinGrams - consumedProtein),
      carbs: Math.round(carbsGrams - consumedCarbs),
      fat: Math.round(fatGrams - consumedFat),
      proteinPctUsed: proteinGrams ? Math.round((consumedProtein / proteinGrams) * 100) : 0,
      carbsPctUsed: carbsGrams ? Math.round((consumedCarbs / carbsGrams) * 100) : 0,
      fatPctUsed: fatGrams ? Math.round((consumedFat / fatGrams) * 100) : 0
    };

    // Pace Rate Guidance
    const rateAdvice = this.computeRateAdvice({
      goalType: p.goalType,
      targetCalories,
      consumedCalories,
      remainingCalories,
      effectiveDelta,
      weeklyRate,
      targetWeight: p.targetWeight,
      daysToTarget,
      targetDate
    });

    return {
      bmr,
      tdee,
      targetCalories,
      minCaloriesFloor,
      effectiveDelta,
      macros: {
        protein: proteinGrams,
        carbs: carbsGrams,
        fat: fatGrams,
        proteinPct,
        carbsPct,
        fatPct
      },
      consumed: {
        calories: consumedCalories,
        protein: consumedProtein,
        carbs: consumedCarbs,
        fat: consumedFat,
        fiber: consumedFiber
      },
      remaining: {
        calories: remainingCalories,
        protein: remainingProtein,
        carbs: remainingCarbs,
        fat: remainingFat
      },
      macroDeltas,
      timeline: {
        weightDiff,
        daysToTarget,
        weeksToTarget,
        targetDate,
        formattedTargetDate: targetDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      },
      rateAdvice,
      todayMeals
    };
  }

  computeRateAdvice(params) {
    const { goalType, targetCalories, consumedCalories, remainingCalories, effectiveDelta, weeklyRate, targetWeight, daysToTarget, targetDate } = params;
    const dateFormatted = targetDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

    if (goalType === "maintain") {
      return {
        status: remainingCalories >= 0 ? "on-track" : "over",
        badge: "Maintenance Rate",
        headline: remainingCalories >= 0 
          ? `${remainingCalories} kcal left to maintain your weight` 
          : `${Math.abs(remainingCalories)} kcal above maintenance budget`,
        description: `Eating ${targetCalories} kcal per day maintains your current body weight comfortably.`,
        actionTip: remainingCalories >= 0 
          ? "You can have a nutritious dinner or snack without gaining weight."
          : "Light activity or a 20-minute walk balances out today's excess."
      };
    }

    if (goalType === "lose") {
      if (remainingCalories > 200) {
        return {
          status: "on-track",
          badge: "On Track for Target Rate",
          headline: `${remainingCalories} kcal remaining today`,
          description: `To hit your desired rate of losing ${weeklyRate} kg/week and reach ${targetWeight} kg by ${dateFormatted}, you need a ${effectiveDelta} kcal daily deficit.`,
          actionTip: `You have ${remainingCalories} kcal remaining. Eating up to this target guarantees you stay exactly on pace to arrive on ${dateFormatted}!`
        };
      } else if (remainingCalories >= 0) {
        return {
          status: "optimal",
          badge: "Perfect Daily Calorie Rate",
          headline: `Near Target: Only ${remainingCalories} kcal remaining`,
          description: `You have hit the sweet spot of your daily deficit (${effectiveDelta} kcal deficit achieved).`,
          actionTip: `Drink plenty of water and wrap up your eating window to lock in today's fat-loss progress.`
        };
      } else {
        const overCal = Math.abs(remainingCalories);
        return {
          status: "over",
          badge: "Surplus Detected (Pace Adjustment Needed)",
          headline: `${overCal} kcal over today's target budget`,
          description: `You've eaten ${consumedCalories} kcal vs your target of ${targetCalories} kcal. This temporarily narrows your deficit for today.`,
          actionTip: `To protect your ${weeklyRate} kg/week rate, you can do a 30-min brisk walk (~180 kcal) or reduce ~${Math.round(overCal / 3)} kcal from your meals over the next 3 days.`
        };
      }
    }

    // Weight / Muscle Gain
    if (remainingCalories > 0) {
      return {
        status: "under",
        badge: "Need More Calories for Target Rate",
        headline: `${remainingCalories} kcal remaining to reach growth rate`,
        description: `To gain ${weeklyRate} kg/week of lean mass and hit ${targetWeight} kg, you need to eat ${targetCalories} kcal/day.`,
        actionTip: `Add a high-protein shake, peanut butter, or nuts to close the ${remainingCalories} kcal gap today.`
      };
    } else {
      return {
        status: "on-track",
        badge: "Growth Target Met",
        headline: `Daily caloric surplus achieved!`,
        description: `You've reached your growth target today. Keep protein high to fuel muscle synthesis.`,
        actionTip: `Ensure you get 7-8 hours of sleep for optimum recovery.`
      };
    }
  }

  // ==========================================
  // NATURAL LANGUAGE AI MEAL PARSER & ESTIMATOR
  // ==========================================

  parseMealNaturalLanguage(text) {
    if (!text || !text.trim()) return null;
    const cleanText = text.toLowerCase().trim();

    // Split text into clauses/items by comma, 'and', '+', '&', 'with'
    const parts = cleanText
      .split(/,|\band\b|\+|\bwith\b|&|\n/)
      .map(p => p.trim())
      .filter(p => p.length > 1);

    const detectedIngredients = [];
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    let totalFiber = 0;

    for (const part of parts) {
      const parsedItem = this.matchFoodItem(part);
      if (parsedItem) {
        detectedIngredients.push(parsedItem);
        totalCalories += parsedItem.calories;
        totalProtein += parsedItem.protein;
        totalCarbs += parsedItem.carbs;
        totalFat += parsedItem.fat;
        totalFiber += parsedItem.fiber;
      }
    }

    // If no specific ingredients matched, fallback to smart macro estimator
    if (detectedIngredients.length === 0) {
      const fallbackItem = this.fallbackEstimation(cleanText);
      detectedIngredients.push(fallbackItem);
      totalCalories = fallbackItem.calories;
      totalProtein = fallbackItem.protein;
      totalCarbs = fallbackItem.carbs;
      totalFat = fallbackItem.fat;
      totalFiber = fallbackItem.fiber;
    }

    return {
      rawInput: text,
      ingredients: detectedIngredients,
      totals: {
        calories: Math.round(totalCalories),
        protein: Math.round(totalProtein),
        carbs: Math.round(totalCarbs),
        fat: Math.round(totalFat),
        fiber: Math.round(totalFiber)
      }
    };
  }

  matchFoodItem(phrase) {
    // 1. Extract quantity and unit
    let quantity = 1;
    let unit = "";

    // Vulgar fractions & words mapping
    let working = phrase
      .replace(/½/g, " 0.5 ")
      .replace(/¼/g, " 0.25 ")
      .replace(/¾/g, " 0.75 ")
      .replace(/⅓/g, " 0.33 ")
      .replace(/\bone\b/g, "1")
      .replace(/\btwo\b/g, "2")
      .replace(/\bthree\b/g, "3")
      .replace(/\bfour\b/g, "4")
      .replace(/\bfive\b/g, "5")
      .replace(/\bhalf\b/g, "0.5")
      .replace(/\ba\b\s+/g, "1 ")
      .replace(/\ban\b\s+/g, "1 ");

    // Match patterns like "200g", "1.5 cups", "2 slices", "1 tbsp", "2"
    const qtyMatch = working.match(/^(\d+(?:\.\d+)?|\d+\/\d+)\s*([a-zA-Z]+)?/);
    if (qtyMatch) {
      if (qtyMatch[1].includes("/")) {
        const [num, den] = qtyMatch[1].split("/").map(Number);
        quantity = den ? num / den : 1;
      } else {
        quantity = parseFloat(qtyMatch[1]) || 1;
      }
      unit = (qtyMatch[2] || "").toLowerCase().trim();
      working = working.substring(qtyMatch[0].length).trim();
    }

    // If no unit extracted directly next to number, search for unit words in working string
    const commonUnits = ["g", "gram", "grams", "kg", "oz", "cup", "cups", "tbsp", "tablespoon", "tablespoons", "tsp", "teaspoon", "slice", "slices", "piece", "pieces", "scoop", "scoops", "bowl", "plate", "can", "fillet", "thigh", "breast", "egg", "eggs", "handful"];
    if (!unit) {
      for (const u of commonUnits) {
        const regex = new RegExp(`\\b${u}\\b`, "i");
        if (regex.test(working)) {
          unit = u;
          working = working.replace(regex, "").trim();
          break;
        }
      }
    }

    // 2. Search in FOOD_DATABASE for best matching food
    let bestFood = null;
    let bestScore = 0;

    for (const food of window.FOOD_DATABASE) {
      for (const alias of food.aliases) {
        if (working.includes(alias)) {
          const score = alias.length; // prioritize longer matching phrases (e.g. "chicken breast" over "chicken")
          if (score > bestScore) {
            bestScore = score;
            bestFood = food;
          }
        }
      }
    }

    if (!bestFood) {
      // Try single token match
      const words = working.split(/\s+/).filter(w => w.length > 2);
      for (const food of window.FOOD_DATABASE) {
        for (const alias of food.aliases) {
          for (const word of words) {
            if (alias.includes(word) && word.length > bestScore) {
              bestScore = word.length;
              bestFood = food;
            }
          }
        }
      }
    }

    if (bestFood) {
      // Determine weight in grams
      let grams = 100; // fallback standard portion
      const defaultUnit = bestFood.defaultUnit;

      if (unit && bestFood.unitWeights && bestFood.unitWeights[unit]) {
        grams = quantity * bestFood.unitWeights[unit];
      } else if (unit === "g" || unit === "gram" || unit === "grams") {
        grams = quantity;
      } else if (unit === "kg") {
        grams = quantity * 1000;
      } else if (unit === "oz") {
        grams = quantity * 28.35;
      } else if (bestFood.unitWeights && bestFood.unitWeights[defaultUnit]) {
        grams = quantity * bestFood.unitWeights[defaultUnit];
      } else {
        grams = quantity * 100;
      }

      const factor = grams / 100;
      return {
        id: bestFood.id,
        name: bestFood.name,
        amount: `${quantity} ${unit || defaultUnit} (~${Math.round(grams)}g)`,
        grams: Math.round(grams),
        calories: Math.round(bestFood.per100g.calories * factor),
        protein: Math.round(bestFood.per100g.protein * factor * 10) / 10,
        carbs: Math.round(bestFood.per100g.carbs * factor * 10) / 10,
        fat: Math.round(bestFood.per100g.fat * factor * 10) / 10,
        fiber: Math.round(bestFood.per100g.fiber * factor * 10) / 10
      };
    }

    return null;
  }

  fallbackEstimation(text) {
    // Generates a scientifically plausible estimation based on keywords in custom/unlisted meal
    let estimatedCalories = 350;
    let protein = 18;
    let carbs = 35;
    let fat = 12;

    if (text.includes("salad") || text.includes("greens")) {
      estimatedCalories = 220; protein = 8; carbs = 15; fat = 14;
    } else if (text.includes("burger") || text.includes("pizza") || text.includes("fries") || text.includes("fried")) {
      estimatedCalories = 680; protein = 28; carbs = 65; fat = 34;
    } else if (text.includes("smoothie") || text.includes("shake")) {
      estimatedCalories = 290; protein = 24; carbs = 38; fat = 4;
    } else if (text.includes("soup") || text.includes("broth")) {
      estimatedCalories = 180; protein = 12; carbs = 18; fat = 5;
    } else if (text.includes("steak") || text.includes("beef") || text.includes("meat")) {
      estimatedCalories = 480; protein = 42; carbs = 8; fat = 30;
    } else if (text.includes("chicken") || text.includes("fish") || text.includes("salmon")) {
      estimatedCalories = 380; protein = 38; carbs = 15; fat = 14;
    }

    return {
      id: "custom_detected",
      name: text.charAt(0).toUpperCase() + text.slice(1),
      amount: "1 estimated portion",
      grams: 250,
      calories: estimatedCalories,
      protein,
      carbs,
      fat,
      fiber: 4
    };
  }

  async analyzeWithGeminiIfAvailable(text) {
    const apiKey = this.state.profile.geminiApiKey;
    if (!apiKey) {
      // Use built-in offline NLP engine
      return this.parseMealNaturalLanguage(text);
    }

    try {
      const prompt = `Analyze this meal description and provide accurate nutritional estimation in JSON format:
Description: "${text}"
Respond ONLY with a valid JSON object matching this schema:
{
  "name": "Concise meal title",
  "totalCalories": 450,
  "protein": 35,
  "carbs": 40,
  "fat": 15,
  "fiber": 6,
  "ingredients": [
    { "name": "Item name", "amount": "quantity", "calories": 200, "protein": 25, "carbs": 0, "fat": 4 }
  ]
}`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      if (!res.ok) throw new Error("Gemini API call failed");
      const data = await res.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          rawInput: text,
          ingredients: parsed.ingredients || [],
          totals: {
            calories: parsed.totalCalories || 400,
            protein: parsed.protein || 20,
            carbs: parsed.carbs || 40,
            fat: parsed.fat || 15,
            fiber: parsed.fiber || 5
          }
        };
      }
    } catch (err) {
      console.warn("Falling back to built-in nutrition NLP engine:", err);
    }

    return this.parseMealNaturalLanguage(text);
  }

  // ==========================================
  // AI MEAL PLAN GENERATOR
  // ==========================================

  generateMealPlan(notify = true) {
    const cal = this.getCalculations();
    const targetCalories = cal.targetCalories;
    const diet = this.state.profile.dietPreference;

    // Split target calories into categories:
    // Breakfast: 25%, Lunch: 35%, Dinner: 30%, Snack: 10%
    const targetBF = targetCalories * 0.25;
    const targetLU = targetCalories * 0.35;
    const targetDI = targetCalories * 0.30;
    const targetSN = targetCalories * 0.10;

    const findBestRecipe = (cat, targetKcal) => {
      let pool = window.RECIPE_DATABASE.filter(r => r.category === cat);
      // Filter by diet if possible
      const dietFiltered = pool.filter(r => r.diets.includes(diet));
      if (dietFiltered.length > 0) pool = dietFiltered;

      // Pick the closest recipe in calories
      pool.sort((a, b) => Math.abs(a.calories - targetKcal) - Math.abs(b.calories - targetKcal));
      return JSON.parse(JSON.stringify(pool[0]));
    };

    const newPlan = {
      createdAt: new Date().toISOString(),
      targetCalories,
      diet,
      meals: {
        breakfast: findBestRecipe("breakfast", targetBF),
        lunch: findBestRecipe("lunch", targetLU),
        dinner: findBestRecipe("dinner", targetDI),
        snack: findBestRecipe("snack", targetSN)
      }
    };

    this.state.activeMealPlan = newPlan;
    this.saveState();

    if (notify) {
      this.showToast("Personalized AI Meal Plan generated!", "success");
      this.render();
      if (window.confetti) {
        window.confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }
    }
  }

  swapMeal(category) {
    if (!this.state.activeMealPlan) return;
    const currentRecipe = this.state.activeMealPlan.meals[category];
    const diet = this.state.profile.dietPreference;

    const pool = window.RECIPE_DATABASE.filter(r => r.category === category);
    const candidates = pool.filter(r => r.id !== currentRecipe.id);

    if (candidates.length > 0) {
      // Pick next candidate
      const next = candidates[Math.floor(Math.random() * candidates.length)];
      this.state.activeMealPlan.meals[category] = JSON.parse(JSON.stringify(next));
      this.saveState();
      this.showToast(`Swapped ${category} to ${next.title}`, "info");
      this.render();
    } else {
      this.showToast(`No other recipes available for ${category}`, "warning");
    }
  }

  logMealPlanItem(category) {
    if (!this.state.activeMealPlan) return;
    const recipe = this.state.activeMealPlan.meals[category];
    if (!recipe) return;

    const newMeal = {
      id: "m_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      category,
      name: recipe.title,
      calories: recipe.calories,
      protein: recipe.protein,
      carbs: recipe.carbs,
      fat: recipe.fat,
      fiber: recipe.fiber,
      rawDescription: `Recipe: ${recipe.title}`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      ingredients: recipe.ingredients
    };

    this.state.meals.unshift(newMeal);
    this.saveState();
    this.showToast(`Logged ${recipe.title} (${recipe.calories} kcal) to today's diary!`, "success");
    this.render();
  }

  logAllMealPlanItems() {
    if (!this.state.activeMealPlan) return;
    const cats = ["breakfast", "lunch", "dinner", "snack"];
    const now = new Date();

    for (const cat of cats) {
      const recipe = this.state.activeMealPlan.meals[cat];
      if (recipe) {
        this.state.meals.unshift({
          id: "m_" + Date.now() + "_" + cat,
          date: now.toISOString().split("T")[0],
          category: cat,
          name: recipe.title,
          calories: recipe.calories,
          protein: recipe.protein,
          carbs: recipe.carbs,
          fat: recipe.fat,
          fiber: recipe.fiber,
          rawDescription: `Recipe: ${recipe.title}`,
          time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          ingredients: recipe.ingredients
        });
      }
    }

    this.saveState();
    this.showToast("All daily plan meals logged to your diary!", "success");
    if (window.confetti) {
      window.confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
    }
    this.render();
  }

  // ==========================================
  // SMART MACRO BALANCER ("WHAT SHOULD I EAT?")
  // ==========================================

  analyzeMacroBalance(cal) {
    const d = cal.macroDeltas;
    const remKcal = cal.remaining.calories;

    // Detect dominant imbalance
    const carbsOver = d.carbs < 0;
    const carbsSkewedHigh = d.carbsPctUsed >= 75 && d.proteinPctUsed < d.carbsPctUsed - 15;
    const fatOver = d.fat < 0;
    const fatSkewedHigh = d.fatPctUsed >= 75 && d.proteinPctUsed < d.fatPctUsed - 15;
    const proteinBehind = d.protein > 25 && d.proteinPctUsed < 60;

    let mode = "balanced";
    let modeBadge = "Balanced Target Mode";
    let modeColor = "indigo";
    let strategyText = "";

    if (remKcal <= 0) {
      mode = "over-calories";
      modeBadge = "Calorie Target Reached";
      modeColor = "rose";
      strategyText = `You have already reached or exceeded today's calorie budget (${Math.abs(remKcal)} kcal over). Focus on hydration, herbal tea, or a 25-minute brisk walk (~180 kcal) if you want to rebalance today's deficit.`;
    } else if (carbsOver || carbsSkewedHigh) {
      mode = "cut-carbs";
      modeBadge = "Carb-Reduction Rebalance Mode";
      modeColor = "amber";
      const carbMsg = carbsOver
        ? `You're already ${Math.abs(d.carbs)}g OVER your carb target today`
        : `You've already used ${d.carbsPctUsed}% of today's carbs while only hitting ${d.proteinPctUsed}% of protein`;
      strategyText = `${carbMsg}. BBH.FIT automatically lowers carbs to minimal levels (<15g) for your remaining ${remKcal} kcal and boosts lean protein + vegetables so your whole day ends balanced!`;
    } else if (fatOver || fatSkewedHigh) {
      mode = "cut-fats";
      modeBadge = "Low-Fat Rebalance Mode";
      modeColor = "teal";
      const fatMsg = fatOver
        ? `You're ${Math.abs(d.fat)}g OVER your fat target today`
        : `You've already used ${d.fatPctUsed}% of today's fat allowance`;
      strategyText = `${fatMsg}. BBH.FIT prioritizes ultra-lean proteins and clean complex carbs for your remaining ${remKcal} kcal while minimizing oils and heavy fats.`;
    } else if (proteinBehind) {
      mode = "boost-protein";
      modeBadge = "Protein Catch-Up Mode";
      modeColor = "indigo";
      strategyText = `You still need ${d.protein}g of protein within ${remKcal} kcal remaining. BBH.FIT prioritizes high-protein, high-satiety meals to protect lean muscle mass.`;
    } else {
      strategyText = `Your macros are nicely aligned! You have ${remKcal} kcal left (${d.protein}g P, ${Math.max(0, d.carbs)}g C, ${Math.max(0, d.fat)}g F). Pick any balanced option below to hit your daily target.`;
    }

    return {
      mode,
      modeBadge,
      modeColor,
      strategyText,
      remKcal,
      proteinGap: d.protein,
      carbsGap: d.carbs,
      fatGap: d.fat,
      carbsOver,
      carbsSkewedHigh,
      fatOver,
      fatSkewedHigh,
      proteinBehind
    };
  }

  buildCustomBalancedPlate(cal, balanceInfo) {
    const remKcal = balanceInfo.remKcal;
    if (remKcal < 100) return null;

    // Target a single satisfying balancing meal (cap at 680 kcal if remaining > 750 so user has room, or full remaining if <= 750)
    const mealBudget = remKcal > 750 ? Math.round(remKcal * 0.65) : remKcal;
    const isVegan = this.state.profile.dietPreference === "vegan";

    // Decide how much of each macro to allocate in this custom plate
    let targetP = Math.max(20, Math.min(55, Math.round(Math.max(0, balanceInfo.proteinGap) * (remKcal > 750 ? 0.65 : 1))));
    let targetC = (balanceInfo.mode === "cut-carbs" || balanceInfo.carbsGap <= 12)
      ? 6 // ultra low carb greens only
      : Math.max(10, Math.min(55, Math.round(balanceInfo.carbsGap * (remKcal > 750 ? 0.6 : 0.9))));
    let targetF = (balanceInfo.mode === "cut-fats" || balanceInfo.fatGap <= 6)
      ? 4
      : Math.max(5, Math.min(22, Math.round(balanceInfo.fatGap * (remKcal > 750 ? 0.6 : 0.85))));

    // Ensure calorie sum fits mealBudget
    let estKcal = targetP * 4 + targetC * 4 + targetF * 9;
    if (estKcal > mealBudget) {
      const scale = mealBudget / estKcal;
      targetP = Math.max(18, Math.round(targetP * scale));
      targetC = Math.max(4, Math.round(targetC * scale));
      targetF = Math.max(2, Math.round(targetF * scale));
    }

    const components = [];
    // 1. Protein base
    if (isVegan) {
      const tofuGrams = Math.min(300, Math.max(120, Math.round((targetP / 10) * 100)));
      components.push({
        name: "Crispy Herb-Spiced Firm Tofu",
        amount: `${tofuGrams}g`,
        calories: Math.round(0.83 * tofuGrams),
        protein: Math.round(0.10 * tofuGrams),
        carbs: Math.round(0.019 * tofuGrams),
        fat: Math.round(0.053 * tofuGrams)
      });
    } else if (balanceInfo.mode === "cut-fats") {
      const shrimpOrWhiteFishGrams = Math.min(260, Math.max(120, Math.round((targetP / 24) * 100)));
      components.push({
        name: "Steamed / Grilled Shrimp or White Fish",
        amount: `${shrimpOrWhiteFishGrams}g`,
        calories: Math.round(0.99 * shrimpOrWhiteFishGrams),
        protein: Math.round(0.24 * shrimpOrWhiteFishGrams),
        carbs: 1,
        fat: Math.round(0.01 * shrimpOrWhiteFishGrams)
      });
    } else {
      const chickenGrams = Math.min(250, Math.max(100, Math.round((targetP / 31) * 100)));
      components.push({
        name: "Grilled Skinless Chicken Breast",
        amount: `${chickenGrams}g`,
        calories: Math.round(1.65 * chickenGrams),
        protein: Math.round(0.31 * chickenGrams),
        carbs: 0,
        fat: Math.round(0.036 * chickenGrams)
      });
    }

    // 2. Fibrous low-carb greens
    components.push({
      name: "Steamed Broccoli & Crisp Baby Spinach Salad",
      amount: "2 cups (180g)",
      calories: 50,
      protein: 5,
      carbs: 8,
      fat: 0.5
    });

    // 3. Carbs only if carbs are NOT over/high
    if (balanceInfo.mode !== "cut-carbs" && balanceInfo.carbsGap > 18 && targetC >= 18) {
      const riceGrams = Math.min(220, Math.max(75, Math.round(((targetC - 8) / 28.2) * 100)));
      components.push({
        name: "Steamed Jasmine / Basmati Rice",
        amount: `${riceGrams}g`,
        calories: Math.round(1.30 * riceGrams),
        protein: Math.round(0.027 * riceGrams),
        carbs: Math.round(0.282 * riceGrams),
        fat: Math.round(0.003 * riceGrams)
      });
    }

    // 4. Healthy fat only if fat is NOT over/high
    if (balanceInfo.mode !== "cut-fats" && balanceInfo.fatGap > 7 && targetF >= 9) {
      const usedFat = components.reduce((s, c) => s + c.fat, 0);
      const extraFatNeeded = Math.max(0, targetF - usedFat);
      if (extraFatNeeded >= 5) {
        const oilGrams = Math.min(18, Math.round(extraFatNeeded));
        components.push({
          name: "Extra Virgin Olive Oil & Lemon Dressing",
          amount: `${oilGrams}g (~${(oilGrams / 14).toFixed(1)} tbsp)`,
          calories: Math.round(8.84 * oilGrams),
          protein: 0,
          carbs: 0,
          fat: oilGrams
        });
      }
    }

    const totals = components.reduce(
      (acc, c) => {
        acc.calories += c.calories;
        acc.protein += c.protein;
        acc.carbs += c.carbs;
        acc.fat += c.fat;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    const title = balanceInfo.mode === "cut-carbs"
      ? "Custom Low-Carb Protein Rebalance Plate"
      : balanceInfo.mode === "cut-fats"
      ? "Custom Ultra-Lean Fat-Control Plate"
      : "Custom Portion-Scaled Balance Plate";

    return {
      title,
      category: "dinner",
      calories: Math.round(totals.calories),
      protein: Math.round(totals.protein),
      carbs: Math.round(totals.carbs),
      fat: Math.round(totals.fat),
      fiber: 6,
      ingredients: components
    };
  }

  rankMealsForBalance(cal, balanceInfo) {
    const diet = this.state.profile.dietPreference;
    const remKcal = Math.max(150, balanceInfo.remKcal);
    // Ideal meal size: if user has a lot of calories left, target ~40-65% per meal; otherwise fit close to remaining
    const idealKcal = remKcal > 750 ? Math.round(remKcal * 0.52) : remKcal;

    let pool = [...window.RECIPE_DATABASE];
    if (diet === "vegan") {
      pool = pool.filter(r => r.diets.includes("vegan"));
    } else if (diet === "vegetarian") {
      pool = pool.filter(r => r.diets.includes("vegetarian") || r.diets.includes("vegan"));
    }

    const scored = pool.map(recipe => {
      let score = 100;
      const reasons = [];

      // 1. Calorie fit (never drastically overshoot remaining calories unless remaining is tiny)
      if (recipe.calories > remKcal + 80) {
        score -= (recipe.calories - remKcal) * 0.35;
      } else {
        score -= Math.abs(recipe.calories - idealKcal) * 0.08;
      }

      // 2. Macro imbalance compensation
      if (balanceInfo.mode === "cut-carbs") {
        if (recipe.carbs <= 12) {
          score += 55;
          reasons.push(`Ultra Low-Carb (${recipe.carbs}g)`);
        } else if (recipe.carbs <= 20) {
          score += 20;
          reasons.push(`Low-Carb (${recipe.carbs}g)`);
        } else {
          score -= recipe.carbs * 2.4;
        }
      }

      if (balanceInfo.mode === "cut-fats") {
        if (recipe.fat <= 10) {
          score += 50;
          reasons.push(`Very Low-Fat (${recipe.fat}g)`);
        } else {
          score -= recipe.fat * 2.2;
        }
      }

      if (balanceInfo.proteinGap > 15) {
        if (recipe.protein >= 35) {
          score += 40;
          reasons.push(`High Protein (+${recipe.protein}g)`);
        } else if (recipe.protein >= 24) {
          score += 22;
          reasons.push(`Protein Boost (+${recipe.protein}g)`);
        }
      }

      if (recipe.calories <= remKcal) {
        reasons.push(`Fits ${recipe.calories}/${remKcal} kcal left`);
      }

      return {
        recipe,
        score,
        reasonText: reasons.slice(0, 3).join(" • ") || "Balanced macro match"
      };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 6);
  }

  openSmartBalancerModal() {
    const modal = document.getElementById("modal-smart-balancer");
    const content = document.getElementById("smart-balancer-content");
    if (!modal || !content) return;

    const cal = this.getCalculations();
    const balanceInfo = this.analyzeMacroBalance(cal);
    const customPlate = this.buildCustomBalancedPlate(cal, balanceInfo);
    this.lastCustomPlate = customPlate;
    const rankedMeals = this.rankMealsForBalance(cal, balanceInfo);

    const badgeColors = {
      amber: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      teal: "bg-teal-500/20 text-teal-300 border-teal-500/30",
      indigo: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
      rose: "bg-rose-500/20 text-rose-300 border-rose-500/30"
    };

    const formatGap = (label, gap, pct) => {
      if (gap < 0) {
        return `<div class="bg-rose-950/50 border border-rose-500/40 rounded-xl p-3 text-center">
          <span class="text-[11px] text-rose-300 font-bold uppercase block">${label}</span>
          <span class="text-base font-extrabold font-mono text-rose-400">+${Math.abs(gap)}g OVER</span>
          <span class="text-[10px] text-rose-300/80 block">${pct}% of target</span>
        </div>`;
      }
      return `<div class="bg-slate-900/70 border border-slate-700/70 rounded-xl p-3 text-center">
        <span class="text-[11px] text-slate-400 font-bold uppercase block">${label}</span>
        <span class="text-base font-extrabold font-mono text-emerald-400">${gap}g left</span>
        <span class="text-[10px] text-slate-400 block">${pct}% eaten</span>
      </div>`;
    };

    // Calculate exact workout minutes to burn surplus calories
    let workoutRecoveryHtml = "";
    if (balanceInfo.remKcal < 0) {
      const surplus = Math.abs(balanceInfo.remKcal);
      const weightKg = this.state.profile.currentWeight || 80;
      // Calories burned per minute formula: (MET * 3.5 * weight_kg) / 200
      const calcMins = (met) => Math.max(5, Math.ceil(surplus / ((met * 3.5 * weightKg) / 200)));

      const workouts = [
        { name: "Brisk Walking", icon: "🚶", mins: calcMins(3.8), note: "Easy on joints" },
        { name: "Cycling (Moderate)", icon: "🚴", mins: calcMins(6.8), note: "Gym bike or outdoor" },
        { name: "Light Jogging / Run", icon: "🏃", mins: calcMins(8.0), note: "Fast calorie burn" },
        { name: "Jump Rope", icon: "⏱️", mins: calcMins(11.0), note: "Shortest time needed" }
      ];

      workoutRecoveryHtml = `
        <div class="p-5 rounded-2xl bg-gradient-to-br from-rose-950/60 via-slate-900/90 to-amber-950/50 border border-rose-500/40 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30">
                Workout Offset Calculator
              </span>
              <h4 class="text-base font-extrabold text-white mt-1">Burn Off Your ${surplus} kcal Surplus</h4>
            </div>
            <span class="text-xs text-slate-300">Calculated for <strong>${weightKg} kg</strong></span>
          </div>
          <p class="text-xs text-slate-300">Pick <strong>one</strong> of the options below to bring today's net calories right back to your target:</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            ${workouts.map(w => `
              <div class="bg-slate-900/80 border border-slate-700/80 rounded-xl p-3 text-center">
                <div class="text-xl mb-1">${w.icon}</div>
                <div class="text-xs font-bold text-slate-100">${w.name}</div>
                <div class="text-lg font-mono font-extrabold text-amber-400 my-0.5">${w.mins} min</div>
                <div class="text-[10px] text-slate-400">${w.note}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    const customPlateHtml = customPlate ? `
      <div class="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/70 via-slate-900/90 to-teal-950/60 border border-indigo-500/40 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              AI Portion-Calibrated Solution
            </span>
            <h4 class="text-lg font-extrabold text-white mt-1">${customPlate.title}</h4>
          </div>
          <div class="text-right">
            <span class="text-2xl font-mono font-extrabold text-amber-400">${customPlate.calories} kcal</span>
            <span class="text-xs text-slate-300 block">P: ${customPlate.protein}g • C: ${customPlate.carbs}g • F: ${customPlate.fat}g</span>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${customPlate.ingredients.map(ing => `
            <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
              <span class="font-medium text-slate-200">${ing.name}</span>
              <span class="font-mono text-indigo-300 font-semibold">${ing.amount}</span>
            </div>
          `).join("")}
        </div>
        <div class="flex justify-end">
          <button onclick="window.nutriApp.logCustomBalancedPlate()" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition">
            <i data-lucide="plus-circle" class="w-4 h-4"></i> Log This Custom Balanced Plate
          </button>
        </div>
      </div>
    ` : "";

    const suggestionsHtml = rankedMeals.map(({ recipe, reasonText }) => `
      <div class="glass-panel p-4 rounded-2xl border border-slate-700/70 flex flex-col justify-between gap-3 glass-card-hover">
        <div>
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="text-2xl">${recipe.imageEmoji || "🍽️"}</span>
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-400">${recipe.category}</span>
                <h5 class="font-bold text-white text-sm leading-snug">${recipe.title}</h5>
              </div>
            </div>
            <span class="font-mono font-bold text-amber-400 text-sm whitespace-nowrap">${recipe.calories} kcal</span>
          </div>
          <div class="mt-2 text-[11px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
            ✓ ${reasonText}
          </div>
          <div class="grid grid-cols-3 gap-2 mt-2.5 text-center bg-slate-900/60 p-2 rounded-xl text-xs font-mono">
            <div><span class="text-slate-400">P:</span> <strong class="text-indigo-300">${recipe.protein}g</strong></div>
            <div><span class="text-slate-400">C:</span> <strong class="text-emerald-300">${recipe.carbs}g</strong></div>
            <div><span class="text-slate-400">F:</span> <strong class="text-amber-300">${recipe.fat}g</strong></div>
          </div>
        </div>
        <button onclick="window.nutriApp.logSuggestedRecipe('${recipe.id}')" class="w-full py-2 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white text-xs font-semibold border border-slate-700 hover:border-indigo-500 transition flex items-center justify-center gap-1.5">
          <i data-lucide="check" class="w-3.5 h-3.5"></i> Log This Meal Now
        </button>
      </div>
    `).join("");

    content.innerHTML = `
      <!-- Strategy Banner -->
      <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${badgeColors[balanceInfo.modeColor] || badgeColors.indigo}">
            ${balanceInfo.modeBadge}
          </span>
          <span class="text-xs font-mono font-bold text-slate-300">
            Remaining Today: <strong class="${balanceInfo.remKcal >= 0 ? "text-emerald-400" : "text-rose-400"}">${balanceInfo.remKcal} kcal</strong>
          </span>
        </div>
        <p class="text-sm text-slate-200 leading-relaxed">${balanceInfo.strategyText}</p>
        <div class="grid grid-cols-3 gap-3 pt-1">
          ${formatGap("Protein", cal.macroDeltas.protein, cal.macroDeltas.proteinPctUsed)}
          ${formatGap("Carbs", cal.macroDeltas.carbs, cal.macroDeltas.carbsPctUsed)}
          ${formatGap("Healthy Fats", cal.macroDeltas.fat, cal.macroDeltas.fatPctUsed)}
        </div>
      </div>
${workoutRecoveryHtml}

      ${customPlateHtml}

      <div class="space-y-3">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400">
          Best-Fit Balancing Meals from BBH.FIT Library (Ranked for Your Remaining Macros):
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${suggestionsHtml}
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
    if (window.lucide) window.lucide.createIcons();
  }

  closeSmartBalancerModal() {
    const modal = document.getElementById("modal-smart-balancer");
    if (modal) modal.classList.add("hidden");
  }

  logCustomBalancedPlate() {
    const plate = this.lastCustomPlate;
    if (!plate) return;

    const newMeal = {
      id: "m_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      category: plate.category || "dinner",
      name: plate.title,
      calories: plate.calories,
      protein: plate.protein,
      carbs: plate.carbs,
      fat: plate.fat,
      fiber: plate.fiber || 6,
      rawDescription: plate.ingredients.map(i => `${i.name} (${i.amount})`).join(", "),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      ingredients: plate.ingredients
    };

    this.state.meals.unshift(newMeal);
    this.saveState();
    this.closeSmartBalancerModal();
    this.showToast(`Logged ${plate.title} (${plate.calories} kcal) — macros balanced!`, "success");
    if (window.confetti) {
      window.confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
    }
    this.render();
  }

  logSuggestedRecipe(recipeId) {
    const recipe = window.RECIPE_DATABASE.find(r => r.id === recipeId);
    if (!recipe) return;

    const newMeal = {
      id: "m_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      category: recipe.category,
      name: recipe.title,
      calories: recipe.calories,
      protein: recipe.protein,
      carbs: recipe.carbs,
      fat: recipe.fat,
      fiber: recipe.fiber || 4,
      rawDescription: `Recipe: ${recipe.title}`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      ingredients: recipe.ingredients
    };

    this.state.meals.unshift(newMeal);
    this.saveState();
    this.closeSmartBalancerModal();
    this.showToast(`Logged ${recipe.title} (${recipe.calories} kcal) to today's diary!`, "success");
    if (window.confetti) {
      window.confetti({ particleCount: 55, spread: 60, origin: { y: 0.6 } });
    }
    this.render();
  }

  adaptMealPlanToBalanceToday() {
    if (!this.state.activeMealPlan) this.generateMealPlan(false);
    const cal = this.getCalculations();
    const balanceInfo = this.analyzeMacroBalance(cal);
    const loggedCategories = new Set(cal.todayMeals.map(m => m.category));
    const cats = ["breakfast", "lunch", "dinner", "snack"];
    const unloggedCats = cats.filter(c => !loggedCategories.has(c));
    const targetCats = unloggedCats.length > 0 ? unloggedCats : ["dinner", "snack"];

    const remKcalPerSlot = Math.max(150, Math.round(Math.max(200, cal.remaining.calories) / targetCats.length));

    targetCats.forEach(cat => {
      const candidates = window.RECIPE_DATABASE.filter(r => r.category === cat);
      const scored = candidates.map(r => {
        let score = 100 - Math.abs(r.calories - remKcalPerSlot) * 0.1;
        if (balanceInfo.mode === "cut-carbs") {
          score -= r.carbs * 2.5;
          if (r.carbs <= 12) score += 50;
        }
        if (balanceInfo.mode === "cut-fats") {
          score -= r.fat * 2.2;
          if (r.fat <= 10) score += 45;
        }
        if (balanceInfo.proteinGap > 20) {
          score += r.protein * 1.4;
        }
        return { r, score };
      });
      scored.sort((a, b) => b.score - a.score);
      if (scored.length > 0) {
        this.state.activeMealPlan.meals[cat] = JSON.parse(JSON.stringify(scored[0].r));
      }
    });

    this.saveState();
    this.render();
    this.showToast(`Adapted unlogged meals (${targetCats.join(", ")}) to balance today's macros!`, "success");
  }

  useRecipeInPlan(recipeId) {
    const recipe = window.RECIPE_DATABASE.find(r => r.id === recipeId);
    if (!recipe || !this.state.activeMealPlan) return;
    this.state.activeMealPlan.meals[recipe.category] = JSON.parse(JSON.stringify(recipe));
    this.saveState();
    this.render();
    this.showToast(`Updated ${recipe.category} in your daily plan to ${recipe.title}`, "info");
  }

  // ==========================================
  // UI EVENT BINDINGS
  // ==========================================

  bindEvents() {
    // Tab switching
    document.querySelectorAll("[data-tab-target]").forEach(btn => {
      btn.addEventListener("click", e => {
        const target = btn.getAttribute("data-tab-target");
        this.switchTab(target);
      });
    });

    // Profile form submit
    const profileForm = document.getElementById("profile-form");
    if (profileForm) {
      profileForm.addEventListener("submit", e => {
        e.preventDefault();
        this.saveProfileFromForm();
      });
    }

    // AI Meal Analyzer Form
    const mealAnalyzerForm = document.getElementById("meal-analyzer-form");
    if (mealAnalyzerForm) {
      mealAnalyzerForm.addEventListener("submit", async e => {
        e.preventDefault();
        await this.handleMealAnalyzeSubmit();
      });
    }

    // Simulator slider
    const simSlider = document.getElementById("sim-deficit-slider");
    if (simSlider) {
      simSlider.addEventListener("input", e => {
        const val = parseInt(e.target.value, 10);
        this.state.simulatorDeficitOverride = val;
        this.renderSimulatorDetails();
        this.updateWeightChart();
      });
    }

    // Water Quick Add buttons
    const btnWater250 = document.getElementById("btn-water-250");
    if (btnWater250) {
      btnWater250.addEventListener("click", () => this.addWater(250));
    }
    const btnWater500 = document.getElementById("btn-water-500");
    if (btnWater500) {
      btnWater500.addEventListener("click", () => this.addWater(500));
    }
    const btnWaterReset = document.getElementById("btn-water-reset");
    if (btnWaterReset) {
      btnWaterReset.addEventListener("click", () => this.resetWater());
    }

    // Add Weigh-in Modal
    const weighInForm = document.getElementById("weighin-form");
    if (weighInForm) {
      weighInForm.addEventListener("submit", e => {
        e.preventDefault();
        this.handleWeighInSubmit();
      });
    }

    // Generate Plan button
    const btnGenPlan = document.getElementById("btn-generate-plan");
    if (btnGenPlan) {
      btnGenPlan.addEventListener("click", () => this.generateMealPlan(true));
    }

    // Log all plan meals button
    const btnLogAllPlan = document.getElementById("btn-log-all-plan");
    if (btnLogAllPlan) {
      btnLogAllPlan.addEventListener("click", () => this.logAllMealPlanItems());
    }

    // Grocery list modal
    const btnGroceryList = document.getElementById("btn-view-grocery");
    if (btnGroceryList) {
      btnGroceryList.addEventListener("click", () => this.openGroceryModal());
    }

    // Reset Demo Data
    const btnResetData = document.getElementById("btn-reset-demo-data");
    if (btnResetData) {
      btnResetData.addEventListener("click", () => {
        if (confirm("Reset all settings, logged meals, and history back to sample demo data?")) {
          localStorage.removeItem("nutriai_state_v1");
          this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
          this.saveState();
          this.init();
          this.showToast("Reset to default demo data!", "info");
        }
      });
    }

    // Preset quick meal chips
    document.querySelectorAll(".quick-meal-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const text = chip.getAttribute("data-text");
        const input = document.getElementById("meal-input-text");
        if (input) {
          input.value = text;
          this.handleMealAnalyzeSubmit();
        }
      });
    });
  }

  switchTab(tabName) {
    this.state.activeTab = tabName;
    document.querySelectorAll("[data-tab-target]").forEach(btn => {
      if (btn.getAttribute("data-tab-target") === tabName) {
        btn.classList.add("tab-active", "border-indigo-500", "text-white");
        btn.classList.remove("text-slate-400", "border-transparent");
      } else {
        btn.classList.remove("tab-active", "border-indigo-500", "text-white");
        btn.classList.add("text-slate-400", "border-transparent");
      }
    });

    document.querySelectorAll(".tab-pane").forEach(pane => {
      if (pane.id === `tab-${tabName}`) {
        pane.classList.remove("hidden");
        pane.classList.add("animate-fade-in");
      } else {
        pane.classList.add("hidden");
        pane.classList.remove("animate-fade-in");
      }
    });

    if (tabName === "simulator") {
      setTimeout(() => this.updateWeightChart(), 100);
    }
  }

  addWater(amount) {
    this.state.profile.waterCurrent = (this.state.profile.waterCurrent || 0) + amount;
    this.saveState();
    this.renderWaterSection();
    this.showToast(`+${amount}ml water added! 💧`, "info");
  }

  resetWater() {
    this.state.profile.waterCurrent = 0;
    this.saveState();
    this.renderWaterSection();
  }

  // ==========================================
  // PROFILE FORM & METRIC UPDATES
  // ==========================================

  saveProfileFromForm() {
    const p = this.state.profile;
    p.name = document.getElementById("prof-name").value || "User";
    p.age = parseInt(document.getElementById("prof-age").value, 10) || 28;
    p.gender = document.getElementById("prof-gender").value;
    p.height = parseFloat(document.getElementById("prof-height").value) || 178;
    p.currentWeight = parseFloat(document.getElementById("prof-current-weight").value) || 80;
    p.targetWeight = parseFloat(document.getElementById("prof-target-weight").value) || 72;
    p.activityLevel = parseFloat(document.getElementById("prof-activity").value) || 1.375;
    p.goalType = document.getElementById("prof-goal").value;
    p.weeklyRate = parseFloat(document.getElementById("prof-weekly-rate").value) || 0.5;
    p.dietPreference = document.getElementById("prof-diet").value;
    p.geminiApiKey = (document.getElementById("prof-api-key")?.value || "").trim();

    this.saveState();
    this.showToast("Profile and targets updated successfully!", "success");
    this.render();
  }

  // ==========================================
  // MEAL ANALYZER SUBMISSION & LOGGING
  // ==========================================

  async handleMealAnalyzeSubmit() {
    const input = document.getElementById("meal-input-text");
    const category = document.getElementById("meal-category-select")?.value || "lunch";
    const text = input ? input.value.trim() : "";
    if (!text) return;

    const resultsContainer = document.getElementById("meal-analysis-result");
    if (!resultsContainer) return;

    // Show loading skeleton
    resultsContainer.innerHTML = `
      <div class="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center space-y-4 py-12 animate-pulse">
        <div class="w-12 h-12 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
        <p class="text-indigo-300 font-medium">NutriAI is analyzing ingredients, portions & calorie density...</p>
      </div>
    `;
    resultsContainer.classList.remove("hidden");

    // Perform analysis
    const result = await this.analyzeWithGeminiIfAvailable(text);
    this.renderMealAnalysisResult(result, category);
  }

  renderMealAnalysisResult(result, category) {
    const resultsContainer = document.getElementById("meal-analysis-result");
    if (!resultsContainer || !result) return;

    const cal = this.getCalculations();
    const mealKcal = result.totals.calories;
    const currentRemaining = cal.remaining.calories;
    const postMealRemaining = currentRemaining - mealKcal;

    // Rate impact advice
    let impactText = "";
    let impactColor = "text-emerald-400";
    let impactBg = "bg-emerald-500/10 border-emerald-500/30";

    if (postMealRemaining >= 0) {
      impactText = `Adding this meal leaves you with <strong>${postMealRemaining} kcal remaining</strong> today. You stay precisely on track to hit <strong>${this.state.profile.targetWeight} kg by ${cal.timeline.formattedTargetDate}</strong>!`;
    } else {
      const overBy = Math.abs(postMealRemaining);
      impactColor = "text-rose-400";
      impactBg = "bg-rose-500/10 border-rose-500/30";
      impactText = `This meal exceeds your daily budget by <strong>${overBy} kcal</strong>. To keep your ${this.state.profile.weeklyRate} kg/week pace, consider a 25-minute brisk walk or shaving ~50 kcal from tomorrow's breakfast.`;
    }

    const ingredientsHtml = result.ingredients.map(ing => `
      <div class="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-sm">
        <div>
          <div class="font-semibold text-slate-100">${ing.name}</div>
          <div class="text-xs text-slate-400">${ing.amount}</div>
        </div>
        <div class="text-right">
          <div class="font-mono font-bold text-amber-400">${ing.calories} kcal</div>
          <div class="text-xs text-slate-400">P: ${ing.protein}g • C: ${ing.carbs}g • F: ${ing.fat}g</div>
        </div>
      </div>
    `).join("");

    resultsContainer.innerHTML = `
      <div class="glass-panel-elevated p-6 rounded-2xl border border-indigo-500/30 space-y-6 animate-fade-in">
        <!-- Meal Summary Header -->
        <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-700/60">
          <div>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
                ${category}
              </span>
              <span class="text-xs text-slate-400">NutriAI Breakdown</span>
            </div>
            <h3 class="text-xl font-bold text-white mt-1">Estimated Nutrition Breakdown</h3>
          </div>
          <div class="flex items-baseline gap-2 bg-slate-900/80 px-4 py-2 rounded-xl border border-amber-500/30">
            <span class="text-3xl font-extrabold font-mono text-amber-400">${mealKcal}</span>
            <span class="text-sm font-semibold text-slate-400">TOTAL KCAL</span>
          </div>
        </div>

        <!-- Macro Badges -->
        <div class="grid grid-cols-4 gap-3">
          <div class="bg-indigo-950/40 border border-indigo-500/20 rounded-xl p-3 text-center">
            <span class="text-xs text-indigo-300 font-semibold uppercase block">Protein</span>
            <span class="text-lg font-bold font-mono text-indigo-100">${result.totals.protein}g</span>
          </div>
          <div class="bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-3 text-center">
            <span class="text-xs text-emerald-300 font-semibold uppercase block">Carbs</span>
            <span class="text-lg font-bold font-mono text-emerald-100">${result.totals.carbs}g</span>
          </div>
          <div class="bg-amber-950/40 border border-amber-500/20 rounded-xl p-3 text-center">
            <span class="text-xs text-amber-300 font-semibold uppercase block">Fats</span>
            <span class="text-lg font-bold font-mono text-amber-100">${result.totals.fat}g</span>
          </div>
          <div class="bg-purple-950/40 border border-purple-500/20 rounded-xl p-3 text-center">
            <span class="text-xs text-purple-300 font-semibold uppercase block">Fiber</span>
            <span class="text-lg font-bold font-mono text-purple-100">${result.totals.fiber}g</span>
          </div>
        </div>

        <!-- Target Rate Impact Advisor Box -->
        <div class="p-4 rounded-xl border ${impactBg} flex items-start gap-3">
          <i data-lucide="compass" class="w-5 h-5 ${impactColor} flex-shrink-0 mt-0.5"></i>
          <div class="text-sm ${impactColor}">
            <div class="font-bold mb-1">Target Rate Impact:</div>
            <div>${impactText}</div>
          </div>
        </div>

        <!-- Ingredient List Breakdown -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Itemized Components:</h4>
          <div class="space-y-2">
            ${ingredientsHtml}
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center justify-end gap-3 pt-2">
          <button id="btn-cancel-meal-result" class="px-4 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-semibold transition">
            Dismiss
          </button>
          <button id="btn-confirm-add-meal" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition flex items-center gap-2">
            <i data-lucide="plus-circle" class="w-4 h-4"></i> Add to Today's Diary
          </button>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    // Attach listeners
    document.getElementById("btn-cancel-meal-result")?.addEventListener("click", () => {
      resultsContainer.classList.add("hidden");
      resultsContainer.innerHTML = "";
    });

    document.getElementById("btn-confirm-add-meal")?.addEventListener("click", () => {
      this.addAnalyzedMealToLog(result, category);
      resultsContainer.classList.add("hidden");
      resultsContainer.innerHTML = "";
      const textInput = document.getElementById("meal-input-text");
      if (textInput) textInput.value = "";
    });
  }

  addAnalyzedMealToLog(result, category) {
    const newMeal = {
      id: "m_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      category,
      name: result.ingredients.length > 1 
        ? `${result.ingredients[0].name} + ${result.ingredients.length - 1} items` 
        : result.ingredients[0].name,
      calories: result.totals.calories,
      protein: result.totals.protein,
      carbs: result.totals.carbs,
      fat: result.totals.fat,
      fiber: result.totals.fiber,
      rawDescription: result.rawInput,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      ingredients: result.ingredients
    };

    this.state.meals.unshift(newMeal);
    this.saveState();
    this.showToast(`Logged meal (${newMeal.calories} kcal) to today's diary!`, "success");
    if (window.confetti) {
      window.confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    }
    this.render();
  }

  deleteMeal(id) {
    this.state.meals = this.state.meals.filter(m => m.id !== id);
    this.saveState();
    this.showToast("Meal removed from diary", "info");
    this.render();
  }

  // ==========================================
  // WEIGH-IN LOGGING
  // ==========================================

  handleWeighInSubmit() {
    const weightInput = document.getElementById("weighin-val");
    const dateInput = document.getElementById("weighin-date");
    const noteInput = document.getElementById("weighin-note");

    const weight = parseFloat(weightInput?.value);
    const date = dateInput?.value || new Date().toISOString().split("T")[0];
    const note = noteInput?.value || "";

    if (!weight) return;

    // Check if entry for date already exists, replace or append
    const existingIndex = this.state.weightHistory.findIndex(w => w.date === date);
    if (existingIndex >= 0) {
      this.state.weightHistory[existingIndex] = { date, weight, note };
    } else {
      this.state.weightHistory.push({ date, weight, note });
    }

    // Sort chronologically
    this.state.weightHistory.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Update current weight in profile to latest
    const latest = this.state.weightHistory[this.state.weightHistory.length - 1];
    this.state.profile.currentWeight = latest.weight;

    this.saveState();
    this.showToast(`Logged weigh-in: ${weight} kg`, "success");
    this.closeWeighInModal();
    this.render();
  }

  openWeighInModal() {
    const modal = document.getElementById("modal-weighin");
    if (modal) {
      modal.classList.remove("hidden");
      const dateInput = document.getElementById("weighin-date");
      if (dateInput) dateInput.value = new Date().toISOString().split("T")[0];
      const weightInput = document.getElementById("weighin-val");
      if (weightInput) weightInput.value = this.state.profile.currentWeight;
    }
  }

  closeWeighInModal() {
    const modal = document.getElementById("modal-weighin");
    if (modal) modal.classList.add("hidden");
  }

  // ==========================================
  // GROCERY LIST GENERATOR
  // ==========================================

  openGroceryModal() {
    const modal = document.getElementById("modal-grocery");
    const content = document.getElementById("grocery-list-content");
    if (!modal || !content || !this.state.activeMealPlan) return;

    const plan = this.state.activeMealPlan.meals;
    const allIngredients = [];

    Object.values(plan).forEach(recipe => {
      if (recipe && recipe.ingredients) {
        recipe.ingredients.forEach(ing => allIngredients.push(ing));
      }
    });

    const itemsHtml = allIngredients.map((ing, idx) => `
      <label class="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:bg-slate-800 cursor-pointer transition">
        <input type="checkbox" class="w-4 h-4 rounded text-indigo-500 focus:ring-indigo-400 bg-slate-900 border-slate-600">
        <span class="flex-1 text-sm font-medium text-slate-200">${ing.name}</span>
        <span class="text-xs font-mono font-semibold text-slate-400 bg-slate-900/60 px-2 py-1 rounded">${ing.amount}</span>
      </label>
    `).join("");

    content.innerHTML = itemsHtml;
    modal.classList.remove("hidden");
    if (window.lucide) window.lucide.createIcons();
  }

  closeGroceryModal() {
    const modal = document.getElementById("modal-grocery");
    if (modal) modal.classList.add("hidden");
  }

  // ==========================================
  // MAIN RENDER ROUTINE
  // ==========================================

  render() {
    const cal = this.getCalculations();

    // 1. Top bar & Dashboard Metrics
    this.renderDashboardHeader(cal);
    this.renderCaloriesProgress(cal);
    this.renderMacroProgress(cal);
    this.renderRateAdvisorCard(cal);
    this.renderTodayMealsList(cal);
    this.renderWaterSection();

    // 2. Meal Plan Tab
    this.renderMealPlanTab(cal);

    // 3. Simulator Tab
    this.renderSimulatorDetails();

    // 4. Profile Form Values
    this.populateProfileForm();

    // 5. Weight History Table
    this.renderWeightHistoryTable();

    // Update Lucide icons
    setTimeout(() => {
      if (window.lucide) window.lucide.createIcons();
    }, 50);
  }

  renderDashboardHeader(cal) {
    const p = this.state.profile;
    const nameEl = document.getElementById("user-display-name");
    if (nameEl) nameEl.textContent = p.name || "Alex";

    const weightStatusEl = document.getElementById("header-weight-status");
    if (weightStatusEl) {
      const diff = Math.abs(p.currentWeight - p.targetWeight).toFixed(1);
      weightStatusEl.textContent = `${p.currentWeight} kg → Target: ${p.targetWeight} kg (${diff} kg to go)`;
    }

    const etaBadgeEl = document.getElementById("header-eta-badge");
    if (etaBadgeEl) {
      etaBadgeEl.textContent = `ETA: ${cal.timeline.formattedTargetDate} (~${cal.timeline.weeksToTarget} wks)`;
    }
  }

  renderCaloriesProgress(cal) {
    const target = cal.targetCalories;
    const consumed = cal.consumed.calories;
    const remaining = cal.remaining.calories;

    const targetEl = document.getElementById("metric-target-calories");
    if (targetEl) targetEl.textContent = target.toLocaleString();

    const consumedEl = document.getElementById("metric-consumed-calories");
    if (consumedEl) consumedEl.textContent = consumed.toLocaleString();

    const remainingEl = document.getElementById("metric-remaining-calories");
    if (remainingEl) remainingEl.textContent = remaining.toLocaleString();

    // Circular Progress percentage
    const percent = Math.min(100, Math.round((consumed / target) * 100));
    const circleEl = document.getElementById("calorie-progress-circle");
    if (circleEl) {
      circleEl.setAttribute("stroke-dasharray", `${percent}, 100`);
      if (consumed > target) {
        circleEl.setAttribute("stroke", "#f43f5e"); // rose-500
      } else {
        circleEl.setAttribute("stroke", "#6366f1"); // indigo-500
      }
    }

    const percentTextEl = document.getElementById("calorie-progress-percent");
    if (percentTextEl) percentTextEl.textContent = `${percent}%`;

    const remainingTextEl = document.getElementById("calorie-circle-remaining-sub");
    if (remainingTextEl) {
      remainingTextEl.textContent = remaining >= 0 ? `${remaining} kcal left` : `${Math.abs(remaining)} kcal over`;
    }
  }

  renderMacroProgress(cal) {
    const macros = [
      { id: "protein", label: "Protein", consumed: cal.consumed.protein, target: cal.macros.protein, color: "bg-indigo-500", text: "text-indigo-400" },
      { id: "carbs", label: "Carbs", consumed: cal.consumed.carbs, target: cal.macros.carbs, color: "bg-emerald-500", text: "text-emerald-400" },
      { id: "fat", label: "Fats", consumed: cal.consumed.fat, target: cal.macros.fat, color: "bg-amber-500", text: "text-amber-400" }
    ];

    macros.forEach(m => {
      const barEl = document.getElementById(`macro-bar-${m.id}`);
      const textEl = document.getElementById(`macro-val-${m.id}`);
      const pct = Math.min(100, Math.round((m.consumed / m.target) * 100));

      if (barEl) barEl.style.width = `${pct}%`;
      if (textEl) textEl.textContent = `${Math.round(m.consumed)}g / ${m.target}g`;
    });

    const fiberEl = document.getElementById("macro-val-fiber");
    if (fiberEl) fiberEl.textContent = `${Math.round(cal.consumed.fiber)}g`;
  }

  renderRateAdvisorCard(cal) {
    const container = document.getElementById("rate-advisor-card");
    if (!container) return;

    const advice = cal.rateAdvice;
    const isOver = advice.status === "over";

    container.className = `glass-panel-elevated p-6 rounded-2xl border transition ${
      isOver ? "border-rose-500/40 glow-rose" : "border-indigo-500/30 glow-indigo"
    }`;

    container.innerHTML = `
      <div class="flex items-start justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              isOver ? "bg-rose-500/20 text-rose-300 border border-rose-500/30" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
            }">
              ${advice.badge}
            </span>
            <span class="text-xs text-slate-400">Smart Pace Engine</span>
          </div>
          <h3 class="text-xl font-extrabold text-white pt-1">${advice.headline}</h3>
          <p class="text-sm text-slate-300">${advice.description}</p>
        </div>
        <div class="p-3 rounded-2xl bg-slate-900/80 border border-slate-700/60 hidden sm:flex items-center justify-center text-indigo-400">
          <i data-lucide="target" class="w-8 h-8"></i>
        </div>
      </div>

      <div class="mt-4 pt-4 border-t border-slate-700/60 flex items-start gap-3 bg-slate-900/40 -mx-6 -mb-6 p-6 rounded-b-2xl">
        <i data-lucide="lightbulb" class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5"></i>
        <div class="text-sm">
          <strong class="text-amber-300">Target Pace Coaching:</strong>
          <span class="text-slate-200 ml-1">${advice.actionTip}</span>
        </div>
      </div>
    `;
  }

  renderTodayMealsList(cal) {
    const listEl = document.getElementById("today-meals-list");
    if (!listEl) return;

    if (cal.todayMeals.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-12 glass-panel rounded-2xl border border-dashed border-slate-700 space-y-3">
          <div class="w-12 h-12 mx-auto rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
            <i data-lucide="utensils" class="w-6 h-6"></i>
          </div>
          <p class="text-slate-400 text-sm">No meals logged yet today.</p>
          <button onclick="window.nutriApp.switchTab('analyzer')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition">
            Add Your First Meal
          </button>
        </div>
      `;
      return;
    }

    const itemsHtml = cal.todayMeals.map(meal => {
      const categoryBadges = {
        breakfast: "bg-amber-500/20 text-amber-300 border-amber-500/30",
        lunch: "bg-blue-500/20 text-blue-300 border-blue-500/30",
        dinner: "bg-purple-500/20 text-purple-300 border-purple-500/30",
        snack: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
      };

      return `
        <div class="glass-panel p-4 rounded-xl border border-slate-700/60 flex items-center justify-between gap-4 glass-card-hover">
          <div class="flex items-center gap-3.5">
            <div class="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-indigo-400 font-bold text-xs uppercase">
              ${meal.category.slice(0, 2)}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-bold text-slate-100 text-sm">${meal.name}</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider border ${categoryBadges[meal.category] || categoryBadges.snack}">
                  ${meal.category}
                </span>
              </div>
              <div class="text-xs text-slate-400 mt-0.5 flex items-center gap-3">
                <span>🕒 ${meal.time}</span>
                <span>•</span>
                <span>P: ${meal.protein}g | C: ${meal.carbs}g | F: ${meal.fat}g</span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div class="text-right">
              <span class="font-mono font-bold text-amber-400 text-base">${meal.calories}</span>
              <span class="text-xs text-slate-400 block -mt-1">kcal</span>
            </div>
            <button onclick="window.nutriApp.deleteMeal('${meal.id}')" title="Delete meal" class="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      `;
    }).join("");

    listEl.innerHTML = itemsHtml;
  }

  renderWaterSection() {
    const current = this.state.profile.waterCurrent || 0;
    const goal = this.state.profile.waterGoal || 2500;
    const pct = Math.min(100, Math.round((current / goal) * 100));

    const currentEl = document.getElementById("water-current-val");
    if (currentEl) currentEl.textContent = current;

    const goalEl = document.getElementById("water-goal-val");
    if (goalEl) goalEl.textContent = goal;

    const barEl = document.getElementById("water-progress-bar");
    if (barEl) barEl.style.width = `${pct}%`;
  }

  // ==========================================
  // MEAL PLAN TAB RENDER
  // ==========================================

  renderMealPlanTab(cal) {
    if (!this.state.activeMealPlan) return;
    const plan = this.state.activeMealPlan;

    const targetKcalEl = document.getElementById("plan-target-kcal-badge");
    if (targetKcalEl) targetKcalEl.textContent = `${plan.targetCalories} kcal / day target`;

    const dietBadgeEl = document.getElementById("plan-diet-badge");
    if (dietBadgeEl) dietBadgeEl.textContent = plan.diet.toUpperCase();

    const categories = ["breakfast", "lunch", "dinner", "snack"];
    categories.forEach(cat => {
      const recipe = plan.meals[cat];
      const container = document.getElementById(`plan-card-${cat}`);
      if (!container || !recipe) return;

      const ingList = recipe.ingredients.map(i => `<li class="text-xs text-slate-300">• ${i.name} (${i.amount})</li>`).join("");

      container.innerHTML = `
        <div class="glass-panel p-5 rounded-2xl border border-slate-700/60 flex flex-col justify-between h-full space-y-4 glass-card-hover">
          <div>
            <div class="flex items-center justify-between pb-3 border-b border-slate-700/60">
              <div class="flex items-center gap-2">
                <span class="text-2xl">${recipe.imageEmoji || "🍽️"}</span>
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-400 block">${cat}</span>
                  <h4 class="font-bold text-white text-base leading-snug">${recipe.title}</h4>
                </div>
              </div>
              <button onclick="window.nutriApp.swapMeal('${cat}')" title="Swap this meal" class="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 border border-slate-700 transition">
                <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> Swap
              </button>
            </div>

            <!-- Recipe Macros -->
            <div class="grid grid-cols-4 gap-2 my-3 text-center bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <div>
                <span class="text-[10px] uppercase font-bold text-slate-400 block">Kcal</span>
                <span class="font-mono font-bold text-amber-400 text-sm">${recipe.calories}</span>
              </div>
              <div>
                <span class="text-[10px] uppercase font-bold text-slate-400 block">P</span>
                <span class="font-mono font-bold text-indigo-300 text-sm">${recipe.protein}g</span>
              </div>
              <div>
                <span class="text-[10px] uppercase font-bold text-slate-400 block">C</span>
                <span class="font-mono font-bold text-emerald-300 text-sm">${recipe.carbs}g</span>
              </div>
              <div>
                <span class="text-[10px] uppercase font-bold text-slate-400 block">F</span>
                <span class="font-mono font-bold text-amber-300 text-sm">${recipe.fat}g</span>
              </div>
            </div>

            <!-- Ingredients Preview -->
            <div class="space-y-1.5">
              <span class="text-[11px] uppercase font-bold text-slate-400">Key Ingredients:</span>
              <ul class="space-y-1 max-h-24 overflow-y-auto pr-1">
                ${ingList}
              </ul>
            </div>
          </div>

          <!-- Quick Log Button -->
          <button onclick="window.nutriApp.logMealPlanItem('${cat}')" class="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600/80 text-white font-semibold text-xs border border-slate-700 hover:border-indigo-500/50 transition flex items-center justify-center gap-2">
            <i data-lucide="check" class="w-4 h-4"></i> Log to Food Diary
          </button>
        </div>
      `;
    });
  }

  // ==========================================
  // SIMULATOR & TIME-TO-TARGET ENGINE
  // ==========================================

  renderSimulatorDetails() {
    const cal = this.getCalculations();
    const p = this.state.profile;

    const slider = document.getElementById("sim-deficit-slider");
    if (slider && this.state.simulatorDeficitOverride === null) {
      slider.value = cal.effectiveDelta;
    }

    const sliderValEl = document.getElementById("sim-deficit-val");
    if (sliderValEl) {
      sliderValEl.textContent = `${cal.effectiveDelta} kcal/day`;
    }

    const projectedKcalEl = document.getElementById("sim-projected-calories");
    if (projectedKcalEl) {
      projectedKcalEl.textContent = `${cal.targetCalories} kcal`;
    }

    const projectedDaysEl = document.getElementById("sim-projected-days");
    if (projectedDaysEl) {
      projectedDaysEl.textContent = `${cal.timeline.daysToTarget} days (~${cal.timeline.weeksToTarget} weeks)`;
    }

    const projectedDateEl = document.getElementById("sim-projected-date");
    if (projectedDateEl) {
      projectedDateEl.textContent = cal.timeline.formattedTargetDate;
    }

    const paceWeeklyKgEl = document.getElementById("sim-weekly-pace-kg");
    if (paceWeeklyKgEl) {
      const paceKg = ((cal.effectiveDelta * 7) / 7700).toFixed(2);
      paceWeeklyKgEl.textContent = `${paceKg} kg / week`;
    }
  }

  updateWeightChart() {
    const canvas = document.getElementById("weight-trajectory-chart");
    if (!canvas || !window.Chart) return;

    const p = this.state.profile;
    const cal = this.getCalculations();

    // Prepare chronological data points: past weigh-ins + forward projection points
    const labels = [];
    const actualData = [];
    const projectedData = [];

    // 1. History
    this.state.weightHistory.forEach(h => {
      labels.push(h.date);
      actualData.push(h.weight);
      projectedData.push(null);
    });

    // 2. Projection forward from today
    const days = cal.timeline.daysToTarget || 60;
    const weeklyDrop = (cal.effectiveDelta * 7) / 7700;
    const weeksCount = Math.min(16, Math.ceil(days / 7));

    let runningWeight = p.currentWeight;
    projectedData[projectedData.length - 1] = runningWeight;

    for (let w = 1; w <= weeksCount; w++) {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + w * 7);
      const dateLabel = futureDate.toISOString().split("T")[0];

      if (p.goalType === "lose") {
        runningWeight = Math.max(p.targetWeight, runningWeight - weeklyDrop);
      } else if (p.goalType === "gain") {
        runningWeight = Math.min(p.targetWeight, runningWeight + weeklyDrop);
      }

      labels.push(dateLabel);
      actualData.push(null);
      projectedData.push(parseFloat(runningWeight.toFixed(2)));

      if (runningWeight === p.targetWeight) break;
    }

    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    this.chartInstance = new window.Chart(canvas, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Actual Weigh-ins (kg)",
            data: actualData,
            borderColor: "#10b981", // emerald-500
            backgroundColor: "rgba(16, 185, 129, 0.2)",
            borderWidth: 3,
            pointRadius: 6,
            pointHoverRadius: 8,
            pointBackgroundColor: "#10b981",
            tension: 0.2
          },
          {
            label: "Projected Target Trajectory (kg)",
            data: projectedData,
            borderColor: "#6366f1", // indigo-500
            backgroundColor: "rgba(99, 102, 241, 0.1)",
            borderWidth: 2,
            borderDash: [6, 6],
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: "#818cf8",
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: "#94a3b8", font: { family: "Plus Jakarta Sans", size: 12 } }
          },
          tooltip: {
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            titleColor: "#f8fafc",
            bodyColor: "#cbd5e1",
            borderColor: "#334155",
            borderWidth: 1,
            padding: 10
          }
        },
        scales: {
          x: {
            grid: { color: "rgba(255, 255, 255, 0.05)" },
            ticks: { color: "#64748b" }
          },
          y: {
            grid: { color: "rgba(255, 255, 255, 0.05)" },
            ticks: { color: "#64748b" }
          }
        }
      }
    });
  }

  renderWeightHistoryTable() {
    const container = document.getElementById("weight-history-tbody");
    if (!container) return;

    const rows = [...this.state.weightHistory].reverse().map((h, i) => `
      <tr class="border-b border-slate-800 hover:bg-slate-800/40 transition">
        <td class="py-3 px-4 text-xs font-mono text-slate-300">${h.date}</td>
        <td class="py-3 px-4 font-mono font-bold text-emerald-400 text-sm">${h.weight} kg</td>
        <td class="py-3 px-4 text-xs text-slate-400">${h.note || "—"}</td>
      </tr>
    `).join("");

    container.innerHTML = rows;
  }

  populateProfileForm() {
    const p = this.state.profile;
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };

    setVal("prof-name", p.name);
    setVal("prof-age", p.age);
    setVal("prof-gender", p.gender);
    setVal("prof-height", p.height);
    setVal("prof-current-weight", p.currentWeight);
    setVal("prof-target-weight", p.targetWeight);
    setVal("prof-activity", p.activityLevel);
    setVal("prof-goal", p.goalType);
    setVal("prof-weekly-rate", p.weeklyRate);
    setVal("prof-diet", p.dietPreference);
    setVal("prof-api-key", p.geminiApiKey || "");

    const bmrStat = document.getElementById("stat-display-bmr");
    const tdeeStat = document.getElementById("stat-display-tdee");
    const cal = this.getCalculations();
    if (bmrStat) bmrStat.textContent = `${cal.bmr} kcal`;
    if (tdeeStat) tdeeStat.textContent = `${cal.tdee} kcal`;
  }

  // Toast notifications
  showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    const colors = {
      success: "border-emerald-500/50 bg-slate-900/95 text-emerald-300",
      info: "border-indigo-500/50 bg-slate-900/95 text-indigo-300",
      warning: "border-amber-500/50 bg-slate-900/95 text-amber-300",
      error: "border-rose-500/50 bg-slate-900/95 text-rose-300"
    };

    toast.className = `p-3.5 px-4 rounded-xl border shadow-xl flex items-center gap-3 text-sm font-medium animate-fade-in ${colors[type] || colors.info}`;
    toast.innerHTML = `
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-8px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
}

// Global initialization
document.addEventListener("DOMContentLoaded", () => {
  window.nutriApp = new NutriAIApp();
});
