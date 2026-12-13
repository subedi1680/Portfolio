import { renderToString } from 'react-dom/server'
import { CacheProvider } from '@emotion/react'
import createCache from '@emotion/cache'
import createEmotionServer from '@emotion/server/create-instance'
import App from './App'

export { github, linkedin, projects } from './content'

// Each static page needs its own set of Material UI styles.
export function render(pathname) {
  const cache = createCache({ key: 'css' })
  const server = createEmotionServer(cache)
  const html = renderToString(
    <CacheProvider value={cache}><App pathname={pathname} /></CacheProvider>,
  )
  const styles = server.constructStyleTagsFromChunks(server.extractCriticalToChunks(html))
  return { html, styles }
}
