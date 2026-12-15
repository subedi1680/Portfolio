import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { github, linkedin, projects, render } from '../dist-ssr/render.js'

const template = await readFile('dist/index.html', 'utf8')
const home = 'https://' + (await readFile('dist/CNAME', 'utf8')).trim() + '/'
const absolute = path => new URL(path, home).href
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const person = {
  '@type': 'Person', '@id': home + '#rajan', name: 'Rajan Subedi', url: home,
  jobTitle: 'Frontend Developer', sameAs: [github, linkedin],
  knowsAbout: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive web design', 'Node.js'],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Gandaki College of Engineering and Science' },
  homeLocation: { '@type': 'City', name: 'Pokhara', containedInPlace: { '@type': 'Country', name: 'Nepal' } },
}
const website = {
  '@type': 'WebSite', '@id': home + '#website', url: home,
  name: 'Rajan Subedi', publisher: { '@id': person['@id'] },
}

function metadata(project, url) {
  const title = project ? `${project.name} – ${project.subject} | Rajan Subedi`
    : 'Rajan Subedi – Frontend Developer in Pokhara, Nepal'
  const description = project?.description ??
    'Rajan Subedi is a frontend developer in Pokhara, Nepal. Explore React and JavaScript projects including Myagdi Jyotish Sewa, JobBridge, CHAUTARI and eMATADAN.'
  const image = absolute((project?.slug ?? 'portfolio') + '-preview.png')
  const alt = project ? project.name + ' screenshot and case study by Rajan Subedi.'
    : 'Rajan Subedi, frontend developer in Pokhara, with an illustrated 3D desk.'
  const page = {
    '@type': project ? 'WebPage' : 'ProfilePage',
    '@id': url + '#page', url, name: title, description, inLanguage: 'en', image,
    isPartOf: { '@id': website['@id'] }, author: { '@id': person['@id'] },
    mainEntity: { '@id': person['@id'] },
  }
  if (project) {
    page.mainEntity = {
      '@type': 'CreativeWork', name: project.name, url: project.site, description,
      '@id': url + '#project', keywords: project.stack,
      hasPart: { '@type': 'SoftwareSourceCode', codeRepository: project.repo },
      image: project.screens.map(screen => absolute(screen.image)),
      [project.team ? 'contributor' : 'creator']: { '@id': person['@id'] },
    }
    page.breadcrumb = {
      '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Portfolio', item: home },
        { '@type': 'ListItem', position: 2, name: project.name, item: url },
      ],
    }
  } else {
    page.hasPart = projects.map(({ slug, name, description }) => {
      const url = absolute('projects/' + slug + '/')
      return { '@type': 'WebPage', '@id': url + '#page', name, url, description }
    })
  }
  const schema = JSON.stringify({ '@context': 'https://schema.org', '@graph': [website, person, page] })
    .replaceAll('<', '\\u003c')
  const tags = {
    description, 'og:title': title, 'og:description': description, 'og:type': 'website',
    'og:site_name': website.name, 'og:url': url, 'og:image': image, 'og:image:alt': alt,
    'og:image:width': '1200', 'og:image:height': '630',
    'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description,
    'twitter:image': image, 'twitter:image:alt': alt,
  }
  return [
    `<title>${escape(title)}</title>`,
    `<link rel="canonical" href="${escape(url)}" />`,
    ...Object.entries(tags).map(([key, value]) =>
      `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}" />`),
    `<script type="application/ld+json">${schema}</script>`,
  ].join('\n    ')
}

// Build HTML, internal links and sitemap entries from the same project list.
const urls = new Set()
for (const project of [null, ...projects]) {
  const path = project ? `/projects/${project.slug}/` : '/'
  const url = absolute(path)
  if (urls.has(url)) throw new Error('Duplicate URL ' + url)
  urls.add(url)
  await access(`dist/${project?.slug ?? 'portfolio'}-preview.png`)
  for (const screen of project?.screens ?? []) await access(join('dist', screen.image))
  const { html, styles } = render(path)
  const output = template
    .replace(/<title>.*?<\/title>/, () => metadata(project, url))
    .replace('</head>', () => styles + '\n  </head>')
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  if (!output.includes('<h1') || !output.includes('rel="canonical"') || output.includes('noindex')) throw new Error('Incomplete page ' + path)
  if (!project) for (const { slug } of projects) {
    if (!output.includes(`href="/projects/${slug}/"`)) throw new Error('Missing crawlable link to ' + slug)
  }
  const dir = join('dist', path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), output)
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Array.from(urls, url => `  <url><loc>${escape(url)}</loc></url>`),
  '</urlset>',
]
await writeFile('dist/sitemap.xml', sitemap.join('\n') + '\n')
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml')}\n`)
console.log('Generated', urls.size, 'pages, sitemap.xml and robots.txt')
