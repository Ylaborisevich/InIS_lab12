const express = require('express');
const {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
} = require('../controllers/articleController');
const { getComments, createComment } = require('../controllers/commentController');

const router = express.Router();

router.get('/', getArticles);
router.get('/:id/comments', getComments);
router.post('/:id/comments', createComment);
router.get('/:id', getArticleById);
router.post('/', createArticle);
router.put('/:id', updateArticle);
router.delete('/:id', deleteArticle);

module.exports = router;
