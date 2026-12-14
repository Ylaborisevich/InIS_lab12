import { formatTimeAgo } from '../../utils/formatTimeAgo.js'

describe('formatTimeAgo', () => {
  const now = new Date('2026-10-12T12:00:00Z')

  it('показывает, что публикация была 2 часа назад', () => {
    const published = new Date('2026-10-12T10:00:00Z')

    expect(formatTimeAgo(published, now)).toBe('2 hours ago')
  })

  it('показывает минуты, если с публикации прошло меньше часа', () => {
    const published = new Date('2026-10-12T11:15:00Z')

    expect(formatTimeAgo(published, now)).toBe('45 minutes ago')
  })

  it('показывает дни для более старой даты', () => {
    const published = new Date('2026-10-09T12:00:00Z')

    expect(formatTimeAgo(published, now)).toBe('3 days ago')
  })
})
