const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Название статьи обязательно'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Текст статьи обязателен'],
    },
    author: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Article', articleSchema);
