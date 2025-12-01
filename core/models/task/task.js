const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    name: { type: String, required: true },
    desc: { type: String, required: true },
    is_done: { type: Boolean, default: false }
});

module.exports = mongoose.model('Task', taskSchema);