export const profile = {
  username: 'Ульяна',
  description:
    'Люблю путешествия, фотографию и долгие прогулки по лесам Вашингтона. Пишу о местах, которые стоит увидеть своими глазами.',
}

const posts = [
  {
    id: 1,
    slug: 'rassvet-nad-oblakami',
    title: 'Рассвет над облаками',
    description: 'Когда долина скрыта туманом, а вершины загораются первым светом...',
    image: '/assets/article-preview.jpg',
    author: 'Ульяна',
    initialLikes: 18,
    publishedAt: '2026-10-12',
    publishedLabel: '12 октября 2026',
    featured: true,
    content: [
      'Мы вышли на хребет ещё до рассвета. Внизу долина была закрыта плотным туманом, и казалось, что тропа обрывается прямо в облака.',
      'Первый свет зацепил только снежные вершины. Пока лагерь внизу оставался серым, гребень уже горел розовым, и это длилось всего несколько минут.',
      'Именно за такими короткими окнами я и возвращаюсь в горы: фотография здесь не про идеальный кадр, а про то, чтобы оказаться на месте вовремя.',
    ],
    comments: [
      {
        id: 1,
        author: 'Ульяна',
        text: 'Очень интересная мысль у автора! Благодарю за такой глубокий анализ! Жду выхода следующих статей!',
      },
    ],
  },
  {
    id: 2,
    slug: 'pochemu-stoit-posetit-forks',
    title: 'Почему стоит посетить Форкс?',
    description: 'С каждым годом количество посетителей бьет рекорды. Разбираемся почему...',
    image: '/assets/forest-1.jpg',
    author: 'Ульяна',
    initialLikes: 12,
    publishedAt: '2026-09-18',
    publishedLabel: '18 сентября 2026',
    featured: false,
    content: [
      'Форкс стоит на краю дождевых лесов полуострова Олимпик. Сюда едут не за витринами, а за мокрым мхом, низкими облаками и тишиной между елями.',
      'С каждым годом количество посетителей бьёт рекорды: город узнали по книгам и фильмам, но остаётся он всё тем же небольшим местом у леса.',
      'Если приехать не на один кадр у таблички, а остаться на пару дней, Форкс становится удобной базой для троп, пляжей и долгих прогулок под дождём.',
    ],
    comments: [
      {
        id: 1,
        author: 'Ульяна',
        text: 'Очень интересная мысль у автора! Благодарю за такой глубокий анализ! Жду выхода следующих статей!',
      },
    ],
  },
  {
    id: 3,
    slug: 'pochemu-stoit-posetit-forks-2',
    title: 'Почему стоит посетить Форкс?',
    description: 'С каждым годом количество посетителей бьет рекорды. Разбираемся почему...',
    image: '/assets/forest-2.jpg',
    author: 'Ульяна',
    initialLikes: 5,
    publishedAt: '2026-07-02',
    publishedLabel: '2 июля 2026',
    featured: false,
    content: [
      'Второй раз я смотрела на Форкс уже без спешки. Дождь здесь не помеха, а часть маршрута: тропы блестят, а папоротник стоит стеной вдоль дороги.',
      'С каждым годом количество посетителей бьёт рекорды, но ранним утром лес по-прежнему пустой. Именно в эти часы город показывает, зачем в него возвращаться.',
      'Я бы оставила на вечер не сувенирные лавки, а запах мокрой коры и свет, который почти не пробивается сквозь кроны.',
    ],
    comments: [
      {
        id: 1,
        author: 'Ульяна',
        text: 'Очень интересная мысль у автора! Благодарю за такой глубокий анализ! Жду выхода следующих статей!',
      },
    ],
  },
  {
    id: 4,
    slug: 'tropy-nacionalnogo-parka-olimpik',
    title: 'Тропы национального парка Олимпик',
    description: 'Густые леса, туманные вершины и маршруты, которые стоит пройти хотя бы раз...',
    image: '/assets/forest-3.jpg',
    author: 'Ульяна',
    initialLikes: 8,
    publishedAt: '2026-10-02',
    publishedLabel: '2 октября 2026',
    featured: false,
    content: [
      'Национальный парк Олимпик собирает в одном дне сразу несколько ландшафтов: мох, туман, горные луга и океан, до которого от леса рукой подать.',
      'Густые леса, туманные вершины и маршруты, которые стоит пройти хотя бы раз, здесь не преувеличение. Даже короткая тропа быстро уводит от парковки в зелёную полутьму.',
      'Я выбираю петли, где можно идти без спешки: смотреть под ноги, слушать капли и не пытаться закрыть весь парк за одни выходные.',
    ],
    comments: [
      {
        id: 1,
        author: 'Ульяна',
        text: 'Очень интересная мысль у автора! Благодарю за такой глубокий анализ! Жду выхода следующих статей!',
      },
    ],
  },
]

const BUILD_TIME_KEY = '__lab7BuildTime'

function formatTime(date) {
  return {
    iso: date.toISOString(),
    label: new Intl.DateTimeFormat('ru-RU', {
      dateStyle: 'long',
      timeStyle: 'medium',
      timeZone: 'Europe/Moscow',
    }).format(date),
  }
}

export function getServerTime() {
  return formatTime(new Date())
}

export function getBuildTime() {
  if (!globalThis[BUILD_TIME_KEY]) {
    globalThis[BUILD_TIME_KEY] = formatTime(new Date())
  }

  return globalThis[BUILD_TIME_KEY]
}

export function getPosts() {
  return posts
    .filter((post) => !post.featured)
    .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt))
    .map((post) => ({ ...post }))
}

export function getFeaturedPost() {
  const post = posts.find((item) => item.featured) ?? posts[0]
  return { ...post }
}

export function getPost(slug) {
  const post = posts.find((item) => item.slug === slug)
  return post ? { ...post, comments: post.comments.map((comment) => ({ ...comment })) } : null
}

export function getStaticPaths() {
  return posts.map((post) => `/posts/${post.slug}`)
}
