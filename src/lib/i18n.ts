import data from '../content/data.json'
import en from '../content/en.json'
import pt from '../content/pt.json'
import site from '../content/site.json'
import theme from '../content/theme.json'

export type Lang = 'pt' | 'en'
export type RouteId = keyof typeof site.routes
export type Locale = typeof pt

export const SITE = site
export const DATA = data
export const THEME = theme
export const LANGS = site.languages.map((item) => item.code) as Lang[]
export const LOCALES: Record<Lang, Locale> = { pt, en }

const INTL_LOCALES: Record<Lang, string> = {
  pt: 'pt-BR',
  en: 'en-US',
}

export function getLocale(lang: Lang): Locale {
  return LOCALES[lang]
}

export function getPath(routeId: RouteId, lang: Lang): string {
  return SITE.routes[routeId].path[lang]
}

export function resolveHref(to: string, lang: Lang): { href: string; external: boolean } {
  if (to.startsWith('external:')) {
    const key = to.slice('external:'.length) as keyof typeof SITE.external
    return { href: SITE.external[key] ?? '#', external: true }
  }

  if (to.startsWith('route:')) {
    const [routePart, anchor] = to.slice('route:'.length).split('#')
    const route = SITE.routes[routePart as RouteId]
    const path = route ? route.path[lang] : getPath('home', lang)
    return { href: `${path}${anchor ? `#${anchor}` : ''}`, external: false }
  }

  if (to.startsWith('http')) {
    return { href: to, external: true }
  }

  return { href: to, external: false }
}

function resolveValue(path: string): unknown {
  let current: unknown = DATA

  for (const part of path.split('.')) {
    if (current === null || current === undefined) return undefined
    if (typeof current === 'object') {
      current = (current as Record<string, unknown>)[part]
    } else {
      return undefined
    }
  }

  return current
}

export function formatNumber(value: number, lang: Lang, digits = 2): string {
  return new Intl.NumberFormat(INTL_LOCALES[lang], {
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatDate(isoDate: string, lang: Lang): string {
  const date = new Date(`${isoDate}T00:00:00Z`)
  const parts = new Intl.DateTimeFormat(INTL_LOCALES[lang], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(date)
  const day = parts.find((part) => part.type === 'day')?.value ?? ''
  const month = (parts.find((part) => part.type === 'month')?.value ?? '').replace('.', '')
  const year = parts.find((part) => part.type === 'year')?.value ?? ''
  return lang === 'pt' ? `${day} ${month} ${year}` : `${month} ${day}, ${year}`
}

export function formatMonth(isoMonth: string, lang: Lang): string {
  const date = new Date(`${isoMonth}-01T00:00:00Z`)
  const parts = new Intl.DateTimeFormat(INTL_LOCALES[lang], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(date)
  const month = (parts.find((part) => part.type === 'month')?.value ?? '').replace('.', '')
  const year = parts.find((part) => part.type === 'year')?.value ?? ''
  return `${month}/${year}`
}

export function formatMonthShort(isoMonth: string, lang: Lang): string {
  const date = new Date(`${isoMonth}-01T00:00:00Z`)
  return new Intl.DateTimeFormat(INTL_LOCALES[lang], {
    month: 'short',
    timeZone: 'UTC',
  })
    .format(date)
    .replace('.', '')
}

export function tr(template: string, lang: Lang): string {
  return template.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_, token: string) => {
    if (token === 'year') return String(DATA.meta.copyrightYear)

    if (token.startsWith('date:')) {
      const value = resolveValue(token.slice('date:'.length))
      return typeof value === 'string' ? formatDate(value, lang) : ''
    }

    const [path, digitsPart] = token.split('|')
    const value = resolveValue(path)

    if (typeof value === 'number') {
      const digits = digitsPart ? Number(digitsPart) : 2
      return formatNumber(value, lang, Number.isFinite(digits) ? digits : 2)
    }

    return typeof value === 'string' ? value : ''
  })
}

export function trList(items: string[], lang: Lang): string[] {
  return items.map((item) => tr(item, lang))
}

