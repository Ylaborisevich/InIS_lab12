import { expect, test } from '@playwright/test'

test('комментирование статьи', async ({ page }) => {
  let articlesRequested = false

  await page.route('**/api/articles**', async (route) => {
    const url = route.request().url()
    const method = route.request().method()

    if (method === 'GET' && url.endsWith('/api/articles')) {
      articlesRequested = true
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            _id: 'article-1',
            title: 'Рассвет над облаками',
            content: 'Мы вышли на хребет ещё до рассвета.',
            author: 'Ульяна',
          },
        ]),
      })
      return
    }

    if (method === 'POST' && url.includes('/comments')) {
      const body = route.request().postDataJSON()
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 'comment-1',
          author: body.author,
          text: body.text,
        }),
      })
      return
    }

    await route.fallback()
  })

  await page.goto('/')
  await page.getByRole('heading', { name: 'Рассвет над облаками' }).click()
  await expect(page).toHaveURL(/\/posts\/rassvet-nad-oblakami/)
  await expect.poll(() => articlesRequested).toBe(true)

  const commentText = 'Хочу пройти этот маршрут на рассвете'
  await page.getByPlaceholder('Напишите комментарий...').fill(commentText)
  await page.getByRole('button', { name: 'Отправить' }).click()

  await expect(page.getByText(commentText)).toBeVisible()
  await expect(page.getByText('Комментарий опубликован')).toBeVisible()
})
