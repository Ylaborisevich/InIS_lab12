<script>
import { getFeaturedPost, getPosts, getServerTime, profile } from '~/data/posts'

export default defineNuxtComponent({
  name: 'HomePage',
  async asyncData() {
    return {
      profile,
      featured: getFeaturedPost(),
      articles: getPosts(),
      renderedAt: getServerTime(),
    }
  },
  head() {
    return {
      title: 'blog — блоговая платформа',
    }
  },
})
</script>

<template>
  <div class="home">
    <h1 class="visually-hidden">Блоговая платформа</h1>
    <p class="render-note">
      Страница отрендерена на сервере при этом запросе (SSR). Время на сервере:
      <time :datetime="renderedAt.iso">{{ renderedAt.label }}</time>
    </p>

    <section class="section">
      <Profile :username="profile.username" :description="profile.description" />
    </section>

    <section class="section">
      <ArticlePreview
        :image="featured.image"
        :title="featured.title"
        :description="featured.description"
        :slug="featured.slug"
      />
    </section>

    <section class="section">
      <h2 class="heading">Свежие публикации</h2>
      <ArticleList :articles="articles" />
    </section>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.section {
  width: 100%;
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

.heading {
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 700;
}
</style>
