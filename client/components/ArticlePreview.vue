<script>
export default {
  name: 'ArticlePreview',
  props: {
    image: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
    },
  },
}
</script>

<template>
  <NuxtLink :to="`/posts/${slug}`" class="preview-link">
    <span class="preview">
      <img :src="image" :alt="title" class="cover" />
      <span class="overlay">
        <h2 class="title">{{ title }}</h2>
        <p class="description">{{ description }}</p>
      </span>
    </span>
  </NuxtLink>
</template>

<style scoped>
.preview-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.preview {
  position: relative;
  display: block;
  width: 100%;
  min-height: 260px;
  border-radius: 14px;
  overflow: hidden;
  background-color: #d4d4d4;
  border: 1px solid #d4d4d4;
}

.cover {
  display: block;
  width: 100%;
  height: 260px;
  object-fit: cover;
}

.overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 24px 20px 18px;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.82) 0%,
    rgba(0, 0, 0, 0.72) 45%,
    rgba(0, 0, 0, 0.28) 100%
  );
}

.title {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}

.description {
  margin: 0;
  font-size: 14px;
  color: #f0f0f0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
}
</style>
