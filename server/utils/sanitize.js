const DOMPurify = require('isomorphic-dompurify');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeText(value) {
  const source = String(value ?? '');
  const cleaned = DOMPurify.sanitize(source, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  }).trim();

  if (cleaned) {
    return cleaned;
  }

  if (source.trim()) {
    return escapeHtml(source);
  }

  return '';
}

module.exports = { sanitizeText };
