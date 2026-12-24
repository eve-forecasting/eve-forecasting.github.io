import type { Lang, RouteId } from './i18n'
import { getPath, SITE, THEME } from './i18n'

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

type DocumentInput = {
  lang: Lang
  routeId: RouteId
  title: string
  description: string
  body: string
  isNotFound?: boolean
}

export function buildDocument({ lang, routeId, title, description, body, isNotFound = false }: DocumentInput): string {
  const langEntry = SITE.languages.find((item) => item.code === lang) ?? SITE.languages[0]
  const path = getPath(routeId, lang)
  const url = `${SITE.baseUrl}${path}`
  const image = `${SITE.baseUrl}${SITE.assets.ogImage}`
  const css = SITE.assets.css

  const alternates = SITE.languages.map((item) => {
    const href = `${SITE.baseUrl}${getPath(routeId, item.code as Lang)}`
    return `<link rel="alternate" hreflang="${item.htmlLang}" href="${escapeHtml(href)}">`
  })
  const defaultHref = `${SITE.baseUrl}${getPath(routeId, SITE.defaultLang as Lang)}`
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(defaultHref)}">`)

  const alternateLocales = SITE.languages
    .filter((item) => item.code !== lang)
    .map((item) => `<meta property="og:locale:alternate" content="${item.ogLocale}">`)
    .join('\n    ')

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brandName,
    url: SITE.baseUrl,
    logo: `${SITE.baseUrl}${SITE.assets.appleTouchIcon}`,
    sameAs: [SITE.external.githubOrg, SITE.external.telegram],
  }

  const jsonLd = JSON.stringify(organization).replaceAll('<', '\\u003c')

  const canonical = isNotFound ? '' : `\n    <link rel="canonical" href="${escapeHtml(url)}">`
  const robots = isNotFound ? `\n    <meta name="robots" content="noindex">` : ''
  const ogUrl = isNotFound ? `${SITE.baseUrl}/404.html` : url

  return `<!doctype html>
<html lang="${langEntry.htmlLang}">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="theme-color" content="${THEME.cores.preto}">${robots}${canonical}
    <link rel="icon" type="image/svg+xml" href="${SITE.assets.favicon}">
    <link rel="apple-touch-icon" href="${SITE.assets.appleTouchIcon}">
    <link rel="preload" href="/fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="${css}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${escapeHtml(SITE.brandName)}">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${escapeHtml(ogUrl)}">
    <meta property="og:image" content="${escapeHtml(image)}">
    <meta property="og:image:width" content="${SITE.assets.ogImageWidth}">
    <meta property="og:image:height" content="${SITE.assets.ogImageHeight}">
    <meta property="og:locale" content="${langEntry.ogLocale}">
    ${alternateLocales}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${escapeHtml(image)}">
    ${isNotFound ? '' : alternates.join('\n    ')}
    <script type="application/ld+json">${jsonLd}</script>
  </head>
  <body>
    ${body}
  </body>
</html>
`
}
