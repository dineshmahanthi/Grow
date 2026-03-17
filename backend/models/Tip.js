const mongoose = require('mongoose');

const tipSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: {
      type: String,
      enum: ['coding', 'aptitude', 'interview', 'resume', 'communication', 'problem-solving'],
      required: true,
    },
    tags: [{ type: String, trim: true }],
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Tip', tipSchema);
