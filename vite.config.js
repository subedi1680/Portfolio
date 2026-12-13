import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Keep the public filename stable while refreshing cached downloads after a CV update.
const cv = readFileSync(new URL('./public/Rajan-Subedi-cv.pdf', import.meta.url))
const cvVersion = createHash('sha256').update(cv).digest('hex').slice(0, 12)

export default defineConfig({
  plugins: [react()],
  define: { 'import.meta.env.CV_VERSION': JSON.stringify(cvVersion) },
  base: '/',
})
