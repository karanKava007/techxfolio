import { closeSync, existsSync, openSync, readSync } from 'node:fs'
import { join, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { personalInfo } from './src/data/personalInfo.js'

const resumeFile = join(import.meta.dirname, 'public', personalInfo.resumePath)

/** True only when a real PDF is in place, so the site never offers a broken download. */
function hasResume() {
  if (!existsSync(resumeFile)) return false
  const header = Buffer.alloc(5)
  const fd = openSync(resumeFile, 'r')
  readSync(fd, header, 0, 5, 0)
  closeSync(fd)
  return header.toString() === '%PDF-'
}

/** Restarts the dev server when the resume is added or removed. */
const watchResume = {
  name: 'watch-resume',
  configureServer(server) {
    const onChange = (file) => {
      if (resolve(file) === resumeFile) server.restart()
    }
    server.watcher.on('add', onChange)
    server.watcher.on('unlink', onChange)
  },
}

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

export default defineConfig(({ command }) => {
  const resumeAvailable = hasResume()
  if (command === 'build' && !resumeAvailable) {
    console.warn(
      `\n  No resume PDF at public${personalInfo.resumePath}. "Request Resume" (email) will show instead of "Download Resume".\n`,
    )
  }
  return {
    plugins: [react(), tailwindcss(), watchResume, siteUrl],
    define: { __RESUME_AVAILABLE__: JSON.stringify(resumeAvailable) },
  }
})
