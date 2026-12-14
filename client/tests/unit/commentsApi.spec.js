import { sendComment } from '../../utils/commentsApi.js'
import { postJson } from '../../utils/http.js'

jest.mock('../../utils/http.js', () => ({
  getJson: jest.fn(),
  postJson: jest.fn(),
}))

describe('sendComment', () => {
  it('отправляет комментарий через модуль http', async () => {
    postJson.mockResolvedValue({ id: 2, author: 'Ульяна', text: 'Текст' })

    const saved = await sendComment(1, { author: 'Ульяна', text: 'Текст' })

    expect(postJson).toHaveBeenCalledWith('http://127.0.0.1:5000/api/articles/1/comments', {
      author: 'Ульяна',
      text: 'Текст',
    })
    expect(saved.text).toBe('Текст')
  })
})
