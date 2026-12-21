// TODO: need review
// an organization key: lowercase letters and digits in words split by single hyphens, "abrigo-luz"
export const KEY = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const MIN = 3

export const MAX = 40

// "Abrigo São Francisco!" -> "abrigo-sao-francisco"
export const suggest = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX)
    .replace(/-+$/, '')
