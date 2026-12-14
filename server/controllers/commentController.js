const Comment = require('../models/Comment');
const { sanitizeText } = require('../utils/sanitize');

function present(comment) {
  return {
    ...comment.toObject(),
    author: sanitizeText(comment.author),
    text: sanitizeText(comment.text),
  };
}

async function getComments(req, res) {
  try {
    const comments = await Comment.find({ articleId: req.params.id }).sort({ createdAt: 1 });
    res.status(200).json(comments.map(present));
  } catch (error) {
    res.status(500).json({ message: 'Не удалось получить комментарии' });
  }
}

async function createComment(req, res) {
  try {
    const text = sanitizeText(req.body.text);
    if (!text.trim()) {
      return res.status(400).json({ message: 'Текст комментария обязателен' });
    }

    const comment = await Comment.create({
      articleId: req.params.id,
      author: sanitizeText(req.body.author),
      text,
    });
    res.status(201).json(present(comment));
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Не удалось сохранить комментарий' });
  }
}

module.exports = {
  getComments,
  createComment,
};
