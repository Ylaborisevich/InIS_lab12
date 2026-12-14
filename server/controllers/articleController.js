const mongoose = require('mongoose');
const Article = require('../models/Article');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function pickFields(body) {
  const fields = {};
  for (const key of ['title', 'content', 'author']) {
    if (body[key] !== undefined) {
      fields[key] = body[key];
    }
  }
  return fields;
}

async function getArticles(req, res) {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({ message: 'Не удалось получить список статей' });
  }
}

async function getArticleById(req, res) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Некорректный идентификатор' });
    }

    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Статья не найдена' });
    }

    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ message: 'Не удалось получить статью' });
  }
}

async function createArticle(req, res) {
  try {
    const article = await Article.create(pickFields(req.body));
    res.status(201).json(article);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Не удалось создать статью' });
  }
}

async function updateArticle(req, res) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Некорректный идентификатор' });
    }

    const article = await Article.findByIdAndUpdate(
      req.params.id,
      pickFields(req.body),
      { new: true, runValidators: true }
    );

    if (!article) {
      return res.status(404).json({ message: 'Статья не найдена' });
    }

    res.status(200).json(article);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Не удалось обновить статью' });
  }
}

async function deleteArticle(req, res) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Некорректный идентификатор' });
    }

    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Статья не найдена' });
    }

    res.status(200).json({ message: 'Статья удалена' });
  } catch (error) {
    res.status(500).json({ message: 'Не удалось удалить статью' });
  }
}

module.exports = {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
};
