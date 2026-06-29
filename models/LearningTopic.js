const mongoose = require('mongoose');

const LearningTopicSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a topic title'],
    trim: true,
    unique: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  explanation: {
    type: String,
    required: [true, 'Please add an explanation for this topic']
  },
  codeSnippet: {
    type: String,
    required: [true, 'Please provide a Python code snippet']
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Create slug before saving if not provided
LearningTopicSchema.pre('validate', function(next) {
  if (this.title && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

module.exports = mongoose.model('LearningTopic', LearningTopicSchema);
