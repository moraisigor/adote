// TODO: need review
'use server'

import { cookies } from 'next/headers'

import { isLocale, LOCALE_COOKIE, type Locale } from './locale'

const YEAR = 60 * 60 * 24 * 365

export async function setLocale(locale: Locale) {
  if (!isLocale(locale)) {
    return
  }

  ;(await cookies()).set(LOCALE_COOKIE, locale, { maxAge: YEAR, path: '/', sameSite: 'lax' })
}
