const mongoose = require('mongoose');

const trekSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    duration: {
        type: String,
        required: true
    },

    difficulty: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    whatsappLink: {
        type: String
    },

    image: {
        type: String
    },

    description: {
        type: String
    }

}, { timestamps: true });

const Trek = mongoose.model('Trek', trekSchema);

module.exports = Trek;