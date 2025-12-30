const express = require('express');
const router = express.Router();

// POST /bmi - calculate BMI
router.post('/', (req, res) => {
    const { weight, height } = req.body;

    if (!weight || !height || weight <= 0 || height <= 0) {
        return res.status(400).json({ error: 'Weight and height must be positive numbers' });
    }

    const bmi = weight / (height * height);
    let category = '';
    let advice = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        advice = 'Consider healthy calorie intake.';
    } else if (bmi < 25) {
        category = 'Normal weight';
        advice = 'Maintain your current lifestyle.';
    } else if (bmi < 30) {
        category = 'Overweight';
        advice = 'Exercise and balanced diet recommended.';
    } else {
        category = 'Obese';
        advice = 'Consult a doctor or nutritionist.';
    }

    res.json({ bmi: bmi.toFixed(2), category, advice });
});

module.exports = router;
