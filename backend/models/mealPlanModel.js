const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
    category: { type: String, required: true }, // Underweight, Normal, Overweight, Obese
    plan: { type: String, required: true }      // Description of meal plan
});

module.exports = mongoose.model('MealPlan', mealPlanSchema);
