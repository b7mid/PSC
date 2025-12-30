const mongoose = require('mongoose');

const charitySchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    website: String
});

module.exports = mongoose.model('Charity', charitySchema);
