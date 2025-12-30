const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    height: {
        type: Number,
        required: true,
        min: 0.5
    },
    weight: {
        type: Number,
        required: true,
        min: 1
    },
    bmi: {
        type: Number
    },
    bmiCategory: {
        type: String
    },
    advice: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
