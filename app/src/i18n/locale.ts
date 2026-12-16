// TODO: need review
export const LOCALE = ['pt-BR', 'en'] as const

export type Locale = (typeof LOCALE)[number]

export const DEFAULT_LOCALE: Locale = 'pt-BR'

export const LOCALE_COOKIE = 'locale'

export const isLocale = (value?: string): value is Locale => LOCALE.includes(value as Locale)

// "en-US,en;q=0.9,pt;q=0.8" -> first supported locale, matching by language when the region differs
export const match = (header?: string | null): Locale | undefined => {
  const list = (header ?? '')
    .split(',')
    .map((e) => {
      const [tag, q] = e.trim().split(';q=')
      return { tag, q: q ? Number(q) : 1 }
    })
    .filter((e) => e.tag)
    .sort((a, b) => b.q - a.q)

  for (const { tag } of list) {
    const found =
      LOCALE.find((e) => e.toLowerCase() === tag.toLowerCase()) ??
      LOCALE.find((e) => e.split('-')[0] === tag.split('-')[0].toLowerCase())

    if (found) {
      return found
    }
  }
}
