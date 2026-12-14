import { getJson, postJson } from './http.js'

export const apiBase = 'http://127.0.0.1:5000'

export function fetchArticles() {
  return getJson(`${apiBase}/api/articles`)
}

export function fetchComments(articleId) {
  return getJson(`${apiBase}/api/articles/${articleId}/comments`)
}

export function sendComment(articleId, comment) {
  return postJson(`${apiBase}/api/articles/${articleId}/comments`, comment)
}
