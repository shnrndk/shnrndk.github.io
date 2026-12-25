import { defineConfig } from 'vite'
import tailwind from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'

export default defineConfig({
  base: './',
  plugins: [
    tailwind(),
    {
      name: 'inline-lettering',
      transformIndexHtml(html) {
        return html.replace('<!-- greetings -->', () =>
          readFileSync('src/greetings.html', 'utf8'),
        )
      },
    },
  ],
  build: { outDir: 'docs', modulePreload: false, copyPublicDir: true },
})
