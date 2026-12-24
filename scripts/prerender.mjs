import { cp, mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrFile = path.join(root, '.ssr', 'render.js')

const mod = await import(`${pathToFileURL(ssrFile).href}?t=${Date.now()}`)

await rm(dist, { recursive: true, force: true })
await mkdir(path.join(dist, 'assets'), { recursive: true })
await cp(path.join(root, 'public'), dist, { recursive: true })

await writeFile(path.join(dist, 'assets', 'site.css'), mod.getSiteCss(), 'utf8')

const pages = mod.getAllPages()
for (const page of pages) {
  const relative = page.path === '/' ? 'index.html' : path.join(page.path.replace(/^\//, ''), 'index.html')
  const output = path.join(dist, relative)
  await mkdir(path.dirname(output), { recursive: true })
  await writeFile(output, page.html, 'utf8')
}

const notFound = mod.renderRequest('/404.html')
await writeFile(path.join(dist, '404.html'), notFound.html, 'utf8')
await writeFile(path.join(dist, 'sitemap.xml'), mod.renderSitemap(), 'utf8')
await writeFile(path.join(dist, 'robots.txt'), mod.renderRobots(), 'utf8')

console.log(`Pré-renderizadas ${pages.length} páginas + 404.html em dist/`)
