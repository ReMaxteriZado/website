import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

/**
 * Archivos estáticos en `public/` que contienen el placeholder `%VITE_SITE_URL%`.
 * Vite solo sustituye variables `%VITE_*%` automáticamente en `index.html`,
 * por lo que estos archivos SEO requieren un reemplazo explícito en dev y build.
 */
const SEO_PUBLIC_FILES = [
  { file: 'robots.txt', contentType: 'text/plain; charset=utf-8' },
  { file: 'sitemap.xml', contentType: 'application/xml; charset=utf-8' },
  { file: 'llms.txt', contentType: 'text/plain; charset=utf-8' },
]

/**
 * Plugin de Vite que sustituye `%VITE_SITE_URL%` en `index.html` y en los archivos SEO
 * de `public/` (`robots.txt`, `sitemap.xml`, `llms.txt`) tanto en el servidor de desarrollo
 * como al finalizar el bundle de producción.
 *
 * @param {string} siteUrl - URL base normalizada sin barra final.
 * @returns {import('vite').Plugin}
 */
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
      // Intercepta peticiones a archivos SEO en dev para servir el dominio real sin escribir en disco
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
      // Reescribe los archivos ya copiados a `dist/` una vez completado el build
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
          // Inyecta solo variables/breakpoints SCSS (0 CSS emitido) en todos los estilos del proyecto
          additionalData: `@use "@/assets/styles/variables.scss" as *;`,
        },
      },
    },
  }
})
