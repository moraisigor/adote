// TODO: need review
import { cookies, headers } from 'next/headers'

import { getRequestConfig } from 'next-intl/server'

import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE, match } from './locale'

// no locale in the url: the cookie (set by the language switch) wins, then the browser language
export default getRequestConfig(async () => {
  const cookie = (await cookies()).get(LOCALE_COOKIE)?.value

  const locale = isLocale(cookie)
    ? cookie
    : (match((await headers()).get('accept-language')) ?? DEFAULT_LOCALE)

  return {
    locale,
    messages: (await import(`./message/${locale}.json`)).default
  }
})
