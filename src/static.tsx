import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import App from './App'
import { person, links, jobs } from './profile'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  alternateName: person.author,
  jobTitle: person.role,
  url: person.site,
  image: person.site + 'sahan-1000.webp',
  sameAs: Object.values(links).filter((l) => l.startsWith('https:')),
  affiliation: { '@type': 'CollegeOrUniversity', name: jobs[0].org },
}
// Pre-render the portfolio for search engines, screen readers and script-free browsers.
// Inline the entry module so the built copy also opens directly from Finder.
const page = 'docs/index.html'
const html = readFileSync(page, 'utf8')
  .replace('rel="stylesheet" crossorigin', 'rel="stylesheet"')
  .replace(
    '</head>',
    () =>
      '<script type="application/ld+json">' +
      JSON.stringify(schema) +
      '</script></head>',
  )
  .replace(
    '<div id="root"></div>',
    () => '<div id="root">' + renderToString(<App />) + '</div>',
  )
  .replace(
    /<script type="module"[^>]*src="\.\/(assets\/[^"]+.js)"><\/script>/,
    (_, path) => {
      const js = readFileSync('docs/' + path, 'utf8').replace(
        /<\/script/gi,
        '<\\/script',
      )
      unlinkSync('docs/' + path)
      return '<script type="module">' + js + '</script>'
    },
  )
writeFileSync(page, html)
