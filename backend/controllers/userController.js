const User = require('../models/userModel');
const calculateBMI = require('../utils/bmi');

// Create user
exports.createUser = async (req, res) => {
    try {
        const { name, height, weight } = req.body;

        const bmiData = calculateBMI(height, weight);

        const user = await User.create({
            name,
            height,
            weight,
            bmi: bmiData.bmi,
            bmiCategory: bmiData.category,
            advice: bmiData.advice
        });

        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get all users
exports.getUsers = async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
};

// Update user (BMI recalculated)
exports.updateUser = async (req, res) => {
    try {
        const { height, weight } = req.body;

        const bmiData = calculateBMI(height, weight);

        const user = await User.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                bmi: bmiData.bmi,
                bmiCategory: bmiData.category,
                advice: bmiData.advice
            },
            { new: true }
        );

        res.json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
};
