<script>
import { assets } from '~/data/assets'
import { sendComment } from '~/utils/commentsApi'

export default {
  name: 'CommentSection',
  props: {
    comments: {
      type: Array,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    articleId: {
      type: [Number, String],
      default: null,
    },
    controlId: {
      type: String,
      required: true,
    },
    serverComments: {
      type: Array,
      default: () => [],
    },
  },
  emits: ['add-comment'],
  data() {
    return {
      avatar: assets.avatar,
      draft: '',
      showError: false,
      sendFailed: false,
      justPublished: false,
      sending: false,
    }
  },
  computed: {
    statusText() {
      if (this.showError) {
        return 'Введите текст комментария'
      }
      if (this.sendFailed) {
        return 'Не удалось отправить комментарий'
      }
      if (this.justPublished) {
        return 'Комментарий опубликован'
      }
      return 'Поделитесь мнением о статье'
    },
    statusClass() {
      if (this.showError || this.sendFailed) {
        return 'error'
      }
      if (this.justPublished) {
        return 'success'
      }
      return 'hint'
    },
    visibleComments() {
      return [...this.comments, ...this.serverComments]
    },
  },
  watch: {
    draft(value) {
      if (!value.trim()) {
        return
      }
      this.showError = false
      this.sendFailed = false
      this.justPublished = false
    },
  },
  methods: {
    async publish() {
      const text = this.draft.trim()
      if (!text || this.sending) {
        this.showError = !text
        this.justPublished = false
        return
      }

      const comment = {
        author: this.username,
        text,
      }

      if (this.articleId !== null && this.articleId !== undefined) {
        this.sending = true
        try {
          const saved = await sendComment(this.articleId, comment)
          comment.author = saved.author || comment.author
          comment.text = saved.text || comment.text
        } catch {
          this.sendFailed = true
          this.showError = false
          this.justPublished = false
          this.sending = false
          return
        }
        this.sending = false
      }

      this.$emit('add-comment', comment)
      this.draft = ''
      this.showError = false
      this.sendFailed = false
      this.justPublished = true
    },
  },
}
</script>

<template>
  <section class="comments">
    <form class="form" @submit.prevent="publish">
      <div class="header">
        <img :src="avatar" alt="" class="avatar" />
        <span class="username">{{ username }}</span>
      </div>
      <div class="input-box">
        <label class="field-label" :for="controlId">Текст комментария</label>
        <textarea
          :id="controlId"
          v-model="draft"
          class="textarea"
          placeholder="Напишите комментарий..."
          rows="4"
          :aria-invalid="showError || sendFailed"
          :aria-describedby="`${controlId}-status`"
        />
        <button type="submit" class="submit" :disabled="sending">Отправить</button>
      </div>
      <p :id="`${controlId}-status`" class="status" :class="statusClass" role="status">
        {{ statusText }}
      </p>
    </form>

    <ul v-if="visibleComments.length" class="list">
      <li v-for="comment in visibleComments" :key="comment._id || comment.id" class="item">
        <img :src="avatar" alt="" class="avatar" />
        <div class="body">
          <p class="comment-author">{{ comment.author }}</p>
          <p class="comment-text" v-html="comment.text"></p>
        </div>
      </li>
    </ul>
    <p v-else class="empty">Комментариев пока нет</p>
  </section>
</template>

<style scoped>
.comments {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px 16px;
  background: #dcdcdc;
  border-radius: 12px;
  width: 100%;
}

.header,
.item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.item {
  align-items: flex-start;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: contain;
  background: transparent;
  flex-shrink: 0;
}

.username,
.comment-author {
  font-size: 15px;
  font-weight: 700;
  color: #111;
}

.field-label {
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #111;
}

.input-box {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 16px;
  padding: 14px 14px 48px;
  min-height: 120px;
}

.textarea {
  width: 100%;
  min-height: 72px;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.45;
  color: #111;
  resize: none;
}

.textarea::placeholder {
  color: #4d4d4d;
}

.submit {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 7px 12px;
  border: none;
  border-radius: 6px;
  background: #555;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.submit:hover {
  background: #333;
}

.status,
.empty {
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
}

.hint {
  color: #555;
}

.error {
  color: #8a1f1f;
}

.success {
  color: #1f6b3a;
}

.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 220px;
  overflow-y: auto;
}

.item {
  background: #fff;
  border-radius: 12px;
  padding: 10px 12px;
}

.comment-author {
  margin: 0 0 4px;
  font-size: 13px;
}

.comment-text {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: #222;
}

.empty {
  color: #555;
}
</style>
