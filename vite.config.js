import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** Netlify sets URL to the site's address, which canonical and og:url need in full. */
const siteUrl = {
  name: 'site-url',
  transformIndexHtml() {
    const url = process.env.URL
    if (!url) return []
    const href = new URL('/', url).href
    return [
      { tag: 'link', attrs: { rel: 'canonical', href }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:url', content: href }, injectTo: 'head' },
    ]
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrl],
})
