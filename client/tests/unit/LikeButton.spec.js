import { mount } from '@vue/test-utils'
import LikeButton from '../../components/LikeButton.vue'

describe('LikeButton', () => {
  it('показывает переданное начальное число лайков', () => {
    const wrapper = mount(LikeButton, {
      props: { initialCount: 18 },
    })

    expect(wrapper.get('.count').text()).toBe('18')
    expect(wrapper.get('button').attributes('aria-label')).toBe(
      'Поставить отметку «нравится», 18',
    )
  })

  it('увеличивает счётчик на 1 по клику', async () => {
    const wrapper = mount(LikeButton, {
      props: { initialCount: 18 },
    })

    await wrapper.get('button').trigger('click')

    expect(wrapper.get('.count').text()).toBe('19')
    expect(wrapper.get('button').attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('button').attributes('aria-label')).toBe(
      'Отметка «нравится» поставлена, 19',
    )
  })
})
