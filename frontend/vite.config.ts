import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

declare const process: { env: Record<string, string | undefined> }
declare const URL: new (value: string) => { origin: string }

// Social crawlers need absolute URLs in the HTML before React runs.
const {
  SITE_URL,
  VERCEL_PROJECT_PRODUCTION_URL,
  NETLIFY,
  URL: netlifyUrl,
} = process.env
const site =
  SITE_URL ||
  (VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + VERCEL_PROJECT_PRODUCTION_URL
    : NETLIFY
      ? netlifyUrl
      : undefined)

export default defineConfig({
  devtools: false,
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-sharing',
      transformIndexHtml(html) {
        if (!site) return html
        const origin = new URL(site).origin
        return {
          html: html.replace(
            'content="/portfolio-preview.png"',
            `content="${origin}/portfolio-preview.png"`,
          ),
          tags: [
            { tag: 'link', attrs: { rel: 'canonical', href: origin + '/' } },
            {
              tag: 'meta',
              attrs: { property: 'og:url', content: origin + '/' },
            },
          ],
        }
      },
    },
  ],
})
