<script>
import { assets } from '~/data/assets'

export default {
  name: 'Profile',
  props: {
    username: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      avatar: assets.avatar,
    }
  },
}
</script>

<template>
  <section class="profile">
    <div class="identity">
      <img :src="avatar" alt="" class="avatar" />
      <p class="username">{{ username }}</p>
    </div>
    <div class="info">
      <h2 class="label">Профиль:</h2>
      <p class="description">{{ description }}</p>
    </div>
  </section>
</template>

<style scoped>
.profile {
  display: flex;
  align-items: flex-start;
  gap: 28px;
  padding: 24px;
  background: #e8e8e8;
  border-radius: 14px;
  width: 100%;
}

.identity {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  min-width: 140px;
}

.avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: contain;
  background: transparent;
}

.username {
  margin: 0;
  padding: 8px 14px;
  background: #fff;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #111;
  text-align: center;
}

.info {
  padding-top: 8px;
}

.label {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  color: #111;
}

.description {
  margin: 0;
  font-size: 15px;
  color: #444;
  line-height: 1.5;
}

@media (max-width: 600px) {
  .profile {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .info {
    padding-top: 0;
  }
}
</style>
