<script>
import { assets } from '~/data/assets'

export default {
  name: 'Header',
  props: {
    username: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      logo: assets.logo,
      avatar: assets.avatar,
    }
  },
}
</script>

<template>
  <header class="header">
    <NuxtLink to="/" class="logo-link" aria-label="На главную">
      <img :src="logo" alt="blog" class="logo" />
    </NuxtLink>
    <nav class="nav" aria-label="Разделы сайта">
      <NuxtLink to="/" class="nav-link">Статьи</NuxtLink>
      <NuxtLink to="/analytics" class="nav-link">Аналитика</NuxtLink>
    </nav>
    <div class="user">
      <span class="username">{{ username }}</span>
      <img :src="avatar" alt="" class="avatar" />
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: #e8e8e8;
  border-radius: 10px;
  width: 100%;
}

.logo-link {
  display: block;
  text-decoration: none;
  line-height: 0;
}

.nav {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-link {
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.nav-link.router-link-active {
  text-decoration: underline;
}

.logo {
  height: 32px;
  width: auto;
  max-width: 120px;
  object-fit: contain;
  display: block;
  background: transparent;
}

.user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.username {
  font-size: 14px;
  font-weight: 600;
  color: #111;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: contain;
  background: transparent;
}
</style>
