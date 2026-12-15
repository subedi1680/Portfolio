import { readFile, readdir } from 'node:fs/promises'
import assert from 'node:assert/strict'

const host = 'www.subedirajan.com.np'
const base = 'https://' + host + '/'
const keyFile = (await readdir('public')).find(name => /^[a-f0-9]{32}\.txt$/.test(name))
const key = keyFile.slice(0, -4)
async function live(url) {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) })
  assert.equal(response.status, 200, url)
  return response.text()
}

const sitemap = await live(base + 'sitemap.xml')
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1])
const urlList = process.argv.slice(2).map(path => new URL(path, base).href)
assert(urlList.length, 'Provide updated paths, e.g. npm run indexnow -- / /projects/jobbridge/')
assert.equal((await live(base + keyFile)).trim(), key)
assert((await live(base + 'robots.txt')).includes('Sitemap: ' + base + 'sitemap.xml'))
await Promise.all(urlList.map(async url => {
  assert(url.startsWith(base) && urls.includes(url), 'Unknown page ' + url)
  const html = await live(url)
  assert(html.includes('rel="canonical" href="' + url + '"') && !html.includes('noindex'))
  assert(html.includes('<h1') && html.includes('https://www.linkedin.com/in/subedi1680/'))
  const schema = /<script type="application\/ld\+json">(.+?)<\/script>/.exec(html)[1]
  const local = await readFile('dist' + new URL(url).pathname + 'index.html', 'utf8')
  assert(local.includes(schema), 'Live metadata differs from build for ' + url)
  console.log('Verified', url)
}))
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ host, key, urlList }), signal: AbortSignal.timeout(20000),
})
console.log('IndexNow', response.status, await response.text())
assert([200, 202].includes(response.status))
