const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    enrollment: {
        type: Number,
        required: true
    },
    age: {
        type: Number,
        required: false
    }
});

module.exports = mongoose.model('Student', studentSchema);