// TODO: need review
import type { Locale } from './locale'
import type message from './message/pt-BR.json'

// pt-BR is the source of truth: a key missing there is a type error
declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale
    Messages: typeof message
  }
}
