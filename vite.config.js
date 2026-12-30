import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const SEO_PUBLIC_FILES = [
  { file: 'robots.txt', contentType: 'text/plain; charset=utf-8' },
  { file: 'sitemap.xml', contentType: 'application/xml; charset=utf-8' },
  { file: 'llms.txt', contentType: 'text/plain; charset=utf-8' },
]

function seoEnvReplacePlugin(siteUrl) {
  let outDir = 'dist'
  let publicDir = 'public'

  const replaceSiteUrl = (content) => content.replaceAll('%VITE_SITE_URL%', siteUrl)

  return {
    name: 'seo-env-replace',
    configResolved(config) {
      outDir = config.build.outDir
      publicDir = config.publicDir
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return replaceSiteUrl(html)
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split('?')[0]
        const match = SEO_PUBLIC_FILES.find(({ file }) => pathname === `/${file}`)
        if (!match) return next()

        const filePath = path.resolve(publicDir, match.file)
        if (!fs.existsSync(filePath)) return next()

        const content = fs.readFileSync(filePath, 'utf-8')
        res.setHeader('Content-Type', match.contentType)
        res.end(replaceSiteUrl(content))
      })
    },
    closeBundle() {
      const resolvedOutDir = path.resolve(process.cwd(), outDir)
      for (const { file } of SEO_PUBLIC_FILES) {
        const targetPath = path.join(resolvedOutDir, file)
        if (fs.existsSync(targetPath)) {
          const content = fs.readFileSync(targetPath, 'utf-8')
          fs.writeFileSync(targetPath, replaceSiteUrl(content), 'utf-8')
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || 'https://www.remaxterizado.es').trim().replace(/\/+$/, '')

  return {
    plugins: [vue(), vueDevTools(), seoEnvReplacePlugin(siteUrl)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/assets/styles/variables.scss" as *;`,
        },
      },
    },
  }
})
