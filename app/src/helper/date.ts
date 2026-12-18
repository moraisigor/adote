// TODO: need review
const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

// "agora", "há 5 minutos", "ontem", "há 3 dias" (or the locale's own); past a month, the date itself
export const ago = (value: string, locale: string, now: number = Date.now()) => {
  const relative = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })

  const date = new Date(value)
  const diff = now - date.getTime()

  if (diff < MINUTE) {
    return relative.format(0, 'second')
  }

  if (diff < HOUR) {
    return relative.format(-Math.floor(diff / MINUTE), 'minute')
  }

  if (diff < DAY) {
    return relative.format(-Math.floor(diff / HOUR), 'hour')
  }

  if (diff < 30 * DAY) {
    return relative.format(-Math.floor(diff / DAY), 'day')
  }

  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(date)
}
