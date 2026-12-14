const Comment = require('../models/Comment');

const articles = [
  { articleId: '1', title: 'Рассвет над облаками' },
  { articleId: '2', title: 'Почему стоит посетить Форкс? (18 сентября 2026)' },
  { articleId: '3', title: 'Почему стоит посетить Форкс? (2 июля 2026)' },
  { articleId: '4', title: 'Тропы национального парка Олимпик' },
];

const dayLabel = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  timeZone: 'Europe/Moscow',
});

function formatDay(isoDate) {
  return dayLabel.format(new Date(`${isoDate}T12:00:00Z`));
}

async function getSummary(req, res) {
  try {
    const [grouped, byDayRaw] = await Promise.all([
      Comment.aggregate([{ $group: { _id: '$articleId', count: { $sum: 1 } } }]),
      Comment.aggregate([
        {
          $group: {
            _id: {
              $dateToString: {
                format: '%Y-%m-%d',
                date: '$createdAt',
                timezone: 'Europe/Moscow',
              },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);

    const counts = new Map(grouped.map((row) => [String(row._id), row.count]));
    const known = new Set(articles.map((article) => article.articleId));
    const items = articles.map((article) => ({
      articleId: article.articleId,
      title: article.title,
      count: counts.get(article.articleId) || 0,
    }));

    for (const row of grouped) {
      const articleId = String(row._id);
      if (!known.has(articleId)) {
        items.push({
          articleId,
          title: `Статья ${articleId}`,
          count: row.count,
        });
      }
    }

    items.sort((left, right) => right.count - left.count || left.title.localeCompare(right.title, 'ru'));

    const total = items.reduce((sum, item) => sum + item.count, 0);
    const withComments = items.filter((item) => item.count > 0).length;
    const top = items.find((item) => item.count > 0) || null;

    res.status(200).json({
      total,
      withComments,
      top: top ? { title: top.title, count: top.count } : null,
      items,
      byDay: byDayRaw.map((row) => ({
        date: row._id,
        label: formatDay(row._id),
        count: row.count,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: 'Не удалось собрать сводку' });
  }
}

module.exports = { getSummary };
