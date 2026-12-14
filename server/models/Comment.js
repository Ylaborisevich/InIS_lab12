const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    articleId: {
      type: String,
      required: [true, 'Идентификатор статьи обязателен'],
    },
    author: {
      type: String,
      trim: true,
      default: '',
    },
    text: {
      type: String,
      required: [true, 'Текст комментария обязателен'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Comment', commentSchema);
