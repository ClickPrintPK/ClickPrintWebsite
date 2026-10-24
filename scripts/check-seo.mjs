import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const output = resolve('dist')
const origin = 'https://clickprint.pk'
const pages = [
  ['/', 'Online Printing in Pakistan'],
  ['/register', 'Register Your Print Shop'],
  ['/contact', 'Contact ClickPrint'],
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms of Service'],
  ['/refund', 'Refund Policy'],
]
const filename = (path) => path === '/' ? 'index.html' : `${path.slice(1)}.html`
const count = (html, expression) => [...html.matchAll(expression)].length
const sitemap = await readFile(resolve(output, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
assert.deepEqual(urls.sort(), pages.map(([path]) => `${origin}${path}`).sort(), 'Sitemap must contain exactly the public routes')
assert.doesNotMatch(sitemap, /<lastmod>/, 'Only add lastmod with a maintained modification date')
const robots = await readFile(resolve(output, 'robots.txt'), 'utf8')
assert.match(robots, /User-agent: \*/)
assert.match(robots, /Allow: \/(?:\r?\n|$)/)
assert.match(robots, /Sitemap: https:\/\/clickprint\.pk\/sitemap\.xml/)

for (const [path, title] of pages) {
  const html = await readFile(resolve(output, filename(path)), 'utf8')
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? ''
  assert.equal(count(head, /<title>/g), 1, `${path}: one title in the initial head`)
  assert(head.includes(title), `${path}: unique page title`)
  assert.equal(count(head, /<meta name="description" content="[^"]+"/g), 1, `${path}: one nonempty description`)
  assert.equal(count(head, /<link rel="canonical"/g), 1)
  assert(head.includes(`rel="canonical" href="${origin}${path}"`), `${path}: canonical URL`)
  assert.equal(count(html, /<h1(?:\s|>)/g), 1, `${path}: prerendered page heading`)
  assert.equal(count(html, /<footer(?:\s|>)/g), 1, `${path}: shared footer`)
  assert.doesNotMatch(html, /<meta name="robots" content="noindex/, `${path}: indexable`)
  const schema = JSON.parse(head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
  assert.equal(schema['@type'], 'Organization')
  assert.equal(schema.logo, `${origin}/logo.png`)

  const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((match) => match[1])
  assert.equal(count(html, /<a(?:\s|>)/g), hrefs.length, `${path}: every link has an href`)
  for (const [target] of pages) assert(hrefs.includes(target), `${path}: crawlable link to ${target}`)
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]))
  for (const href of hrefs.filter((value) => value.startsWith('#'))) {
    assert(ids.has(href.slice(1)), `${path}: local anchor ${href} exists`)
  }
  for (const asset of html.matchAll(/(?:src|href)="(\/assets\/[^"#?]+)"/g)) {
    await access(resolve(output, asset[1].slice(1)))
  }
}

const notFound = await readFile(resolve(output, '404.html'), 'utf8')
assert.match(notFound, /<h1[^>]*>Page not found<\/h1>/)
assert.match(notFound, /<meta name="robots" content="noindex, follow"/)
assert.doesNotMatch(notFound, /rel="canonical"/)
for (const asset of ['logo.png', 'favicon.ico', 'favicon.png']) await access(resolve(output, asset))
const config = JSON.parse(await readFile(resolve(output, 'wrangler.json'), 'utf8'))
assert.equal(config.assets.not_found_handling, '404-page')
assert.equal(config.assets.html_handling, 'drop-trailing-slash')
console.log('SEO output checks passed: six HTML pages, metadata, links, assets, sitemap and 404.')

// Optional: check real responses from `npm run preview` (Cloudflare's local runtime).
const base = process.argv[2]
if (base) {
  for (const [path, title] of pages) {
    const response = await fetch(new URL(path, base), { redirect: 'manual' })
    assert.equal(response.status, 200, `${path}: HTTP 200`)
    assert.match(response.headers.get('content-type'), /text\/html/)
    assert((await response.text()).includes(title), `${path}: correct initial response`)
  }
  for (const path of ['/this-page-does-not-exist', '/contact/missing', '/CONTACT']) {
    const response = await fetch(new URL(path, base), { redirect: 'manual' })
    assert.equal(response.status, 404, `${path}: real HTTP 404`)
    assert.match(await response.text(), /Page not found/)
  }
  for (const path of ['/contact/', '/contact.html', '/index.html']) {
    const response = await fetch(new URL(path, base), { redirect: 'manual' })
    assert.equal(response.status, 307, `${path}: canonical redirect`)
    assert.equal(new URL(response.headers.get('location'), base).pathname, path === '/index.html' ? '/' : '/contact')
  }
  for (const path of ['/robots.txt', '/sitemap.xml', '/logo.png', '/favicon.ico', '/favicon.png']) {
    assert.equal((await fetch(new URL(path, base))).status, 200, `${path}: publicly served`)
  }
  console.log('Cloudflare HTTP checks passed: public pages, 404s, canonical redirects and crawl assets.')
}
