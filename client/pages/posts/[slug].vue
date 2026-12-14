<script>
import { assets } from '~/data/assets'
import { getBuildTime, getPost } from '~/data/posts'
import { fetchArticles, fetchComments } from '~/utils/commentsApi'
import { formatTimeAgo } from '~/utils/formatTimeAgo'

export default defineNuxtComponent({
  name: 'PostPage',
  setup() {
    const route = useRoute()

    useHead(() => {
      const post = getPost(String(route.params.slug))

      if (!post) {
        return { title: 'Статья не найдена — blog' }
      }

      return {
        title: `${post.title} — blog`,
        meta: [{ name: 'description', content: post.description }],
      }
    })
  },
  async asyncData() {
    const nuxtApp = useNuxtApp()
    const slug = String(useRoute().params.slug)
    const post = getPost(slug)

    if (!post) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Статья не найдена',
      })
    }

    const cached = Object.values(nuxtApp.payload?.data || {}).find(
      (entry) => entry?.post?.slug === slug && entry.generatedAt,
    )

    let storedComments = []
    try {
      storedComments = await fetchComments(post.id)
    } catch {
      storedComments = []
    }

    return {
      post,
      generatedAt: cached?.generatedAt ?? getBuildTime(),
      storedComments,
    }
  },
  data() {
    return {
      heartIcon: assets.heart,
      extraComments: [],
      apiArticles: [],
    }
  },
  computed: {
    comments() {
      return [...this.post.comments, ...this.extraComments]
    },
    publishedAgo() {
      return formatTimeAgo(this.post.publishedAt)
    },
  },
  mounted() {
    fetchArticles()
      .then((articles) => {
        this.apiArticles = articles
      })
      .catch(() => {
        this.apiArticles = []
      })
  },
  methods: {
    addComment(comment) {
      this.extraComments.push({
        id: Date.now(),
        author: comment.author,
        text: comment.text,
      })
    },
  },
})
</script>

<template>
  <article class="post">
    <p class="render-note">
      Страница сгенерирована при сборке (SSG) и отдаётся готовым HTML. Время сборки:
      <time :datetime="generatedAt.iso">{{ generatedAt.label }}</time>
    </p>

    <NuxtLink to="/" class="back">К списку статей</NuxtLink>

    <img :src="post.image" :alt="post.title" class="cover" />

    <header class="heading">
      <h1 class="title">{{ post.title }}</h1>
      <p class="meta">{{ post.author }} · {{ post.publishedLabel }} · {{ publishedAgo }}</p>
    </header>

    <div class="body">
      <p v-for="(paragraph, index) in post.content" :key="index">{{ paragraph }}</p>
    </div>

    <div class="actions">
      <LikeButton :initial-count="post.initialLikes" :icon="heartIcon" />
    </div>

    <CommentSection
      :comments="comments"
      :username="post.author"
      :article-id="post.id"
      :server-comments="storedComments || []"
      :control-id="`comment-${post.id}`"
      @add-comment="addComment"
    />
  </article>
</template>

<style scoped>
.post {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.render-note {
  margin: 0;
  padding: 12px 16px;
  background: #fff;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.45;
  color: #333;
}

.back {
  align-self: flex-start;
  padding: 8px 12px;
  border-radius: 8px;
  background: #e8e8e8;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
}

.back:hover {
  background: #dedede;
}

.cover {
  width: 100%;
  max-height: 460px;
  object-fit: cover;
  border-radius: 14px;
  background: #d4d4d4;
}

.heading {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.title {
  margin: 0;
  font-size: 32px;
  line-height: 1.2;
}

.meta {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #555;
}

.body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 760px;
}

.body p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: #222;
}

.actions {
  display: flex;
  align-items: center;
}

@media (max-width: 600px) {
  .title {
    font-size: 26px;
  }
}
</style>
