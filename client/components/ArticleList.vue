<script>
import ArticleCard from './ArticleCard.vue'

export default {
  name: 'ArticleList',
  components: {
    ArticleCard,
  },
  props: {
    articles: {
      type: Array,
      required: true,
    },
  },
}
</script>

<template>
  <div v-if="articles.length" class="cards">
    <ArticleCard
      v-for="article in articles"
      :key="article.id"
      :slug="article.slug"
      :title="article.title"
      :description="article.description"
      :image="article.image"
      :author="article.author"
      :published-label="article.publishedLabel"
      :initial-likes="article.initialLikes"
    />
  </div>
  <p v-else class="empty">Статей пока нет</p>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  width: 100%;
}

.empty {
  margin: 0;
  font-size: 15px;
  color: #444;
}

@media (max-width: 900px) {
  .cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
