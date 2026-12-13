import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { studies } from './src/studies.js'

// GitHub Pages needs an HTML file at each shareable URL, including for social crawlers.
function studyPages() {
  return {
    name: 'study-pages',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html'].source
      for (const [slug, study] of Object.entries(studies)) {
        const title = `${study.name} | Rajan Subedi`
        const description = `${study.title}. ${study.team ? 'Built by Rajan Subedi and his team.' : 'A solo project by Rajan Subedi.'}`
        const source = html
          .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
          .replace(/(property="og:title" content=")[^"]+/, `$1${title}`)
          .replace(/((?:name="description"|property="og:description") content=")[^"]+/g, `$1${description}`)
          .replaceAll('portfolio-preview.png', `${slug}-preview.png`)
          .replace(/(property="og:image:alt" content=")[^"]+/, `$1${study.name} screenshot and case study by Rajan Subedi.`)
          .replaceAll('https://www.subedirajan.com.np/"', `https://www.subedirajan.com.np/projects/${slug}/"`)
        this.emitFile({ type: 'asset', fileName: `projects/${slug}/index.html`, source })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), studyPages()],
  base: '/',
})
