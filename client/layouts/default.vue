<script>
import { profile } from '~/data/posts'

export default {
  name: 'DefaultLayout',
  data() {
    return {
      username: profile.username,
    }
  },
}
</script>

<template>
  <div class="page">
    <a class="skip" href="#content">Перейти к содержимому</a>
    <Header :username="username" />
    <main id="content" class="main" tabindex="-1">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.skip {
  position: absolute;
  left: 12px;
  top: 8px;
  z-index: 30;
  padding: 8px 12px;
  border-radius: 8px;
  background: #111;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  transform: translateY(-150%);
}

.skip:focus {
  transform: none;
}

.page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 20px 32px 48px;
}

.main {
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-top: 24px;
}

@media (max-width: 600px) {
  .page {
    padding: 16px 12px 40px;
  }
}
</style>
