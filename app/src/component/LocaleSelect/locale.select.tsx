// TODO: need review
'use client'

import { useTransition, type FunctionComponent } from 'react'

import { useRouter } from 'next/navigation'

import { setLocale } from '@/i18n/action'
import { LOCALE, type Locale } from '@/i18n/locale'
import { Select } from '@hollowsoft/estopinha'
import { useLocale, useTranslations } from 'next-intl'

export const LocaleSelect: FunctionComponent = () => {
  const t = useTranslations('locale')

  const locale = useLocale()
  const router = useRouter()

  const [pending, start] = useTransition()

  // the cookie is read on the server, so the page renders again with the new messages
  const onChange = (value: Locale) =>
    start(async () => {
      await setLocale(value)
      router.refresh()
    })

  return (
    <Select
      aria-label={t('label')}
      value={locale}
      disabled={pending}
      onChange={(e) => onChange(e.target.value as Locale)}>
      {LOCALE.map((e) => (
        <option
          key={e}
          value={e}>
          {t(e)}
        </option>
      ))}
    </Select>
  )
}
