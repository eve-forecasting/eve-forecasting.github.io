import { renderToStaticMarkup } from 'react-dom/server'
import { App } from './App'
import baseCss from './styles/base.css?raw'
import componentsCss from './styles/components.css?raw'
import fontsCss from './styles/fonts.css?raw'
import layoutCss from './styles/layout.css?raw'
import { buildDocument, escapeHtml } from './lib/html'
import type { Lang, RouteId } from './lib/i18n'
import { getLocale, getPath, LANGS, SITE, tr } from './lib/i18n'
import { getTokensCss } from './lib/theme'

const CSS_PARTS = [fontsCss, baseCss, layoutCss, componentsCss]

export function getSiteCss(): string {
  return [getTokensCss(), ...CSS_PARTS].join('\n')
}

function renderPageHtml(routeId: RouteId, lang: Lang, notFound = false): string {
  const locale = getLocale(lang)
  const meta = notFound ? locale.pages.notFound.meta : locale.pages[routeId].meta
  const title = tr(meta.title, lang)
  const description = tr(meta.description, lang)
  const body = renderToStaticMarkup(<App lang={lang} routeId={routeId} notFound={notFound} />)

  return buildDocument({
    lang,
    routeId,
    title,
    description,
    body,
    isNotFound: notFound,
  })
}

export function renderRequest(rawUrl: string): { status: number; html: string } {
  const pathname = (rawUrl.split('?')[0]?.split('#')[0] || '/') as string

  if (pathname === '/404.html') {
    return { status: 404, html: renderPageHtml('home', SITE.defaultLang as Lang, true) }
  }

  for (const lang of LANGS) {
    for (const routeId of Object.keys(SITE.routes) as RouteId[]) {
      const routePath = getPath(routeId, lang)
      const withoutSlash = routePath === '/' ? '/' : routePath.replace(/\/$/, '')
      if (pathname === routePath || pathname === withoutSlash) {
        return { status: 200, html: renderPageHtml(routeId, lang) }
      }
    }
  }

  return { status: 404, html: renderPageHtml('home', SITE.defaultLang as Lang, true) }
}

export function getAllPages(): Array<{ routeId: RouteId; lang: Lang; path: string; html: string }> {
  const pages: Array<{ routeId: RouteId; lang: Lang; path: string; html: string }> = []

  for (const lang of LANGS) {
    for (const routeId of Object.keys(SITE.routes) as RouteId[]) {
      pages.push({
        routeId,
        lang,
        path: getPath(routeId, lang),
        html: renderPageHtml(routeId, lang),
      })
    }
  }

  return pages
}

export function renderSitemap(): string {
  const urls: string[] = []
  const entries = Object.entries(SITE.routes) as Array<[RouteId, (typeof SITE.routes)[RouteId]]>

  for (const [routeId, route] of entries) {
    if (!route.inSitemap) continue

    for (const lang of LANGS) {
      const loc = `${SITE.baseUrl}${getPath(routeId, lang)}`
      const alternates = SITE.languages
        .map((item) => {
          const href = `${SITE.baseUrl}${getPath(routeId, item.code as Lang)}`
          return `    <xhtml:link rel="alternate" hreflang="${item.htmlLang}" href="${escapeHtml(href)}"/>`
        })
        .join('\n')
      const defaultHref = `${SITE.baseUrl}${getPath(routeId, SITE.defaultLang as Lang)}`

      urls.push(
        `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(defaultHref)}"/>\n  </url>`,
      )
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}

export function renderRobots(): string {
  return `User-agent: *\nAllow: /\nSitemap: ${SITE.baseUrl}/sitemap.xml\n`
}
