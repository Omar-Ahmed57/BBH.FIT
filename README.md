# BBH.FIT — Smart Meal Plans, Calorie Estimator & Goal Acceleration Web App

A modern, responsive web application designed to compute calorie targets, generate personalized meal plans, estimate natural language meal nutrition with AI, track daily progress, balance remaining macros dynamically, and provide real-time guidance on how much you need to reach your target weight rate.

---

## 🌟 Key Features

### 1. Scientific Metabolic & Goal Calculations
- **Mifflin-St Jeor BMR Equation**: Calculates your Basal Metabolic Rate using age, biological sex, height, and weight.
- **TDEE (Total Daily Energy Expenditure)**: Factored with customized physical activity multipliers (1.2x to 1.9x).
- **Target Deficit / Surplus**:
  - Automatically translates your target weekly pace (e.g. 0.25 kg, 0.5 kg, 0.75 kg, 1.0 kg/week) into an exact daily calorie budget.
  - Enforces safe biological minimums (1,500 kcal for men, 1,200 kcal for women).
- **Time-to-Target Estimator**:
  - Uses the 7,700 kcal / kg fat standard to calculate the exact number of days, weeks, and calendar date you will reach your desired weight.

### 2. Natural Language AI Meal Estimator & Logger
- **Describe Any Meal in Natural Language**: Type items like:
  - *"2 scrambled eggs with 1 slice whole wheat toast, 1/2 avocado, and black coffee"*
  - *"Grilled chicken breast 200g with 1 cup jasmine rice and steamed broccoli"*
  - *"Chicken shawarma wrap with garlic sauce and a diet coke"*
- **Itemized Nutritional Breakdown**:
  - Automatically identifies ingredients, quantities, standard weights, and cooking preparations.
  - Decomposes into calories, protein, carbohydrates, healthy fats, and dietary fiber.
- **Smart Target Rate Impact Advisor**:
  - Instantly reveals:
    - How many calories this meal adds to your intake.
    - How many calories you have left for the rest of the day.
    - Whether you are on pace to hit your required weekly rate to reach your target weight on schedule.
    - Actionable coaching (e.g. brisk walking equivalent, meal adjustment tips).
- **Zero-Setup Built-in Offline NLP Engine**:
  - Runs 100% offline with zero dependencies or API keys required.
  - Optional support for your Google Gemini API Key if you want live cloud AI processing.

### 3. AI Personalized Meal Plan Generator & Swapper
- **Tailored Daily Meal Plans**: Generates Breakfast, Lunch, Dinner, and Snacks that hit your exact calorie and macro targets.
- **Dietary Preference Filtering**: High-Protein, Balanced Macro, Keto, Mediterranean, Low-Carb, or Plant-Based / Vegan.
- **One-Click Meal Swapper**: Swap any single meal for an alternate dish with matching calories.
- **One-Click Diary Logging**: Push individual recipes or the entire daily plan into today's diary.
- **Interactive Grocery Shopping List**: Categorized checklist with print and copy options.

### 4. Interactive Target Weight & Pace Simulator
- **Interactive What-If Calorie Slider**:
  - Adjust your daily deficit/surplus to see the real-time effect on your ETA date and weekly progress.
- **Chart.js Progress Curve**:
  - Graphs your historical weigh-ins alongside your projected trajectory to target weight.

### 5. Daily Diary & Hydration Tracking
- **Food Diary**: Grouped by Breakfast, Lunch, Dinner, and Snacks.
- **Macro Distribution Bars**: Real-time progress towards daily Protein, Carb, and Fat targets.
- **Water Hydration Tracker**: Quick-add buttons for 250ml glasses and 500ml bottles.
- **LocalStorage Auto-Persistence**: All logged meals, weigh-ins, and profile preferences persist automatically.

---

## 🚀 How to Run the App

### Option A: Double-Click Direct Launch (Zero Installation)
Simply double-click `start.bat` or open `index.html` in Google Chrome, Microsoft Edge, Brave, or Firefox.

### Option B: Local HTTP Server (PowerShell)
Open PowerShell in this directory and run:
```powershell
.\server.ps1
```
This serves the application on `http://localhost:5000` and automatically opens your browser.

---

## 📁 File Structure

- `index.html`: Main responsive single-page application interface.
- `app.js`: Core scientific calculations, natural language AI parser, meal generator, and Chart.js controller.
- `food-data.js`: Comprehensive nutritional database (150+ foods with piece weights and macros).
- `meal-recipes.js`: Curated recipes for the AI Meal Plan Generator across diet goals.
- `styles.css`: Custom animations, glassmorphism cards, and print styling.
- `server.ps1`: Lightweight local HTTP server.
- `start.bat`: Quick launcher batch file.
