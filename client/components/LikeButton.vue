<script>
export default {
  name: 'LikeButton',
  props: {
    initialCount: {
      type: Number,
      required: true,
    },
    icon: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      count: this.initialCount,
      liked: false,
    }
  },
  computed: {
    label() {
      const action = this.liked
        ? 'Отметка «нравится» поставлена'
        : 'Поставить отметку «нравится»'
      return `${action}, ${this.count}`
    },
  },
  methods: {
    onClick() {
      this.count += 1
      this.liked = true
    },
  },
}
</script>

<template>
  <button
    type="button"
    class="like-button"
    :aria-label="label"
    :aria-pressed="liked"
    @click="onClick"
  >
    <img v-if="icon" :src="icon" alt="" :class="{ heart: !liked, 'heart-liked': liked }" />
    <span class="count">{{ count }}</span>
  </button>
</template>

<style scoped>
.like-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 8px;
}

.like-button:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.like-button:focus-visible {
  outline: 3px solid #0b57d0;
  outline-offset: 3px;
}

.heart,
.heart-liked {
  display: block;
  width: 22px;
  height: 22px;
  object-fit: contain;
}

.heart {
  opacity: 0.45;
}

.heart-liked {
  opacity: 1;
}

.count {
  font-size: 14px;
  font-weight: 600;
  color: #222;
  min-width: 12px;
  line-height: 1;
}
</style>
