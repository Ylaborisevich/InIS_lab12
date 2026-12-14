<script>
import CommentSection from './CommentSection.vue'
import LikeButton from './LikeButton.vue'
import { assets } from '~/data/assets'

export default {
  name: 'ArticleCard',
  components: {
    CommentSection,
    LikeButton,
  },
  props: {
    slug: {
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
    image: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    publishedLabel: {
      type: String,
      required: true,
    },
    initialLikes: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      heartIcon: assets.heart,
      commentIcon: assets.comment,
      shareIcon: assets.share,
      isCommentOpen: false,
      returnFocus: null,
      comments: [
        {
          id: 1,
          author: this.author,
          text: 'Очень интересная мысль у автора! Благодарю за такой глубокий анализ! Жду выхода следующих статей!',
        },
      ],
    }
  },
  computed: {
    articlePath() {
      return `/posts/${this.slug}`
    },
  },
  watch: {
    isCommentOpen(isOpen) {
      if (typeof window === 'undefined') {
        return
      }

      if (isOpen) {
        this.returnFocus = document.activeElement
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
        document.body.style.overflow = 'hidden'
        document.body.style.paddingRight = `${scrollbarWidth}px`
        window.addEventListener('keydown', this.onKeydown)
        this.$nextTick(() => {
          this.$refs.dialog?.querySelector('textarea')?.focus()
        })
      } else {
        document.body.style.overflow = ''
        document.body.style.paddingRight = ''
        window.removeEventListener('keydown', this.onKeydown)
        this.returnFocus?.focus?.()
        this.returnFocus = null
      }
    },
  },
  beforeUnmount() {
    if (typeof window === 'undefined') {
      return
    }

    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    window.removeEventListener('keydown', this.onKeydown)
  },
  methods: {
    toggleComment() {
      this.isCommentOpen = !this.isCommentOpen
    },
    closeComment() {
      this.isCommentOpen = false
    },
    onKeydown(event) {
      if (event.key === 'Escape') {
        this.closeComment()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const dialog = this.$refs.dialog
      if (!dialog) {
        return
      }

      const items = [...dialog.querySelectorAll('a, button, textarea, input')].filter(
        (item) => !item.disabled,
      )
      if (!items.length) {
        return
      }

      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    },
    addComment(comment) {
      this.comments.push({
        id: Date.now(),
        author: comment.author,
        text: comment.text,
      })
    },
  },
}
</script>

<template>
  <article class="card">
    <NuxtLink :to="articlePath" class="image-link">
      <img :src="image" :alt="title" class="image" />
    </NuxtLink>
    <div class="content">
      <NuxtLink :to="articlePath" class="title-link">
        <h3 class="title">{{ title }}</h3>
      </NuxtLink>
      <p class="author">{{ author }}</p>
      <p class="published">{{ publishedLabel }}</p>
      <p class="description">{{ description }}</p>
      <div class="actions">
        <LikeButton :initial-count="initialLikes" :icon="heartIcon" />
        <button
          type="button"
          class="icon-button"
          aria-label="Комментарии"
          :aria-expanded="isCommentOpen"
          :aria-controls="`comments-${slug}`"
          @click="toggleComment"
        >
          <img :src="commentIcon" alt="" class="icon" />
        </button>
        <button type="button" class="icon-button" aria-label="Поделиться">
          <img :src="shareIcon" alt="" class="icon" />
        </button>
      </div>
    </div>
  </article>

  <Teleport to="body">
    <div
      v-if="isCommentOpen"
      class="overlay"
      @click.self="closeComment"
      @keydown="onKeydown"
    >
      <div
        :id="`comments-${slug}`"
        ref="dialog"
        class="dialog"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`comments-title-${slug}`"
      >
        <div class="dialog-header">
          <div>
            <p class="dialog-label">Комментарии</p>
            <h3 :id="`comments-title-${slug}`" class="dialog-title">{{ title }}</h3>
          </div>
          <button type="button" class="close" @click="closeComment">Закрыть</button>
        </div>
        <CommentSection
          :comments="comments"
          :username="author"
          :control-id="`comment-${slug}`"
          @add-comment="addComment"
        />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  width: 100%;
  background: #e8e8e8;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.image-link,
.title-link {
  text-decoration: none;
  color: inherit;
}

.image {
  width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;
  background: #d4d4d4;
}

.content {
  padding: 14px 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #111;
  line-height: 1.3;
}

.title-link:hover .title {
  text-decoration: underline;
}

.author {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #555;
}

.published {
  margin: 0;
  font-size: 12px;
  color: #666;
}

.description {
  margin: 0;
  font-size: 13px;
  color: #333;
  line-height: 1.45;
  flex: 1;
}

.actions {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
  padding-top: 4px;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 6px;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 8px;
}

.icon-button:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.icon-button:focus-visible,
.title-link:focus-visible,
.image-link:focus-visible {
  outline: 3px solid #0b57d0;
  outline-offset: 3px;
}

.icon {
  display: block;
  object-fit: contain;
  flex-shrink: 0;
}

.icon {
  width: 20px;
  height: 20px;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.45);
}

.dialog {
  width: min(520px, 100%);
  max-height: min(80vh, 720px);
  overflow: auto;
  padding: 16px;
  background: #f3f3f3;
  border-radius: 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22);
}

.dialog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.dialog-label {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 600;
  color: #666;
}

.dialog-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #111;
  line-height: 1.3;
}

.close {
  flex-shrink: 0;
  padding: 7px 12px;
  border: none;
  border-radius: 6px;
  background: #555;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.close:hover {
  background: #333;
}
</style>
