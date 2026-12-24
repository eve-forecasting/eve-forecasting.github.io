import theme from '../content/theme.json'

export function getTokensCss(): string {
  const vars: string[] = []

  for (const [key, value] of Object.entries(theme.fontes)) {
    vars.push(`--fonte-${key}:${value};`)
  }

  for (const [key, value] of Object.entries(theme.cores)) {
    vars.push(`--cor-${key}:${value};`)
  }

  for (const [key, value] of Object.entries(theme.espacos)) {
    vars.push(`--esp-${key}:${value};`)
  }

  for (const [key, value] of Object.entries(theme.raios)) {
    vars.push(`--raio-${key}:${value};`)
  }

  for (const [key, value] of Object.entries(theme.layout)) {
    vars.push(`--layout-${key}:${value};`)
  }

  for (const [key, value] of Object.entries(theme.movimento)) {
    vars.push(`--mov-${key}:${value};`)
  }

  return `:root{${vars.join('')}}`
}
