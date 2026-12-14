const MINUTE = 60
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const MONTH = 30 * DAY

function unit(value, one, many) {
  return value === 1 ? `1 ${one} ago` : `${value} ${many} ago`
}

export function formatTimeAgo(value, now = new Date()) {
  const published = value instanceof Date ? value : new Date(value)
  const seconds = Math.floor((now.getTime() - published.getTime()) / 1000)

  if (seconds < MINUTE) {
    return 'just now'
  }

  if (seconds < HOUR) {
    return unit(Math.floor(seconds / MINUTE), 'minute', 'minutes')
  }

  if (seconds < DAY) {
    return unit(Math.floor(seconds / HOUR), 'hour', 'hours')
  }

  if (seconds < MONTH) {
    return unit(Math.floor(seconds / DAY), 'day', 'days')
  }

  return unit(Math.floor(seconds / MONTH), 'month', 'months')
}
