const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a question title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a question description']
  },
  difficulty: {
    type: String,
    required: [true, 'Please specify the difficulty level'],
    enum: ['Easy', 'Medium', 'Hard']
  },
  answer: {
    type: String,
    required: [true, 'Please add a sample answer or explanation']
  },
  tags: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Question', QuestionSchema);
