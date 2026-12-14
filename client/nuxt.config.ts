import { fileURLToPath } from 'node:url'
import { getStaticPaths } from './data/posts.js'

const assetsDir = fileURLToPath(new URL('./assets', import.meta.url))

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  vite: {
    optimizeDeps: {
      include: ['plotly.js-dist-min'],
    },
  },
  srcDir: '.',
  ssr: true,
  css: ['~/styles/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'blog — блоговая платформа',
      meta: [
        {
          name: 'description',
          content:
            'Блог о путешествиях, лесах Вашингтона и местах, которые стоит увидеть своими глазами.',
        },
      ],
    },
  },
  routeRules: {
    '/': { ssr: true, prerender: false },
    '/posts/**': { prerender: true },
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: getStaticPaths(),
    },
    publicAssets: [
      {
        baseURL: '/assets',
        dir: assetsDir,
        maxAge: 60 * 60 * 24 * 7,
      },
    ],
  },
})
