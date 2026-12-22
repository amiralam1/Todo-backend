const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
  {
    todo: { type: String, required: true, trim: true, maxlength: 500 },
    isCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Todo', todoSchema);
