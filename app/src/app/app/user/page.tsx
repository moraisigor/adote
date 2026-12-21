// TODO: need review
'use client'

import { SubHead, Text } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { LocaleSelect } from '@/component/LocaleSelect'
import { UserForm } from '@/component/UserForm'
import { UserRemove } from '@/component/UserRemove'

import { useGetCurrentUser } from '@/http/user'

export default function Page() {
  const t = useTranslations('locale')

  const { data: user } = useGetCurrentUser()

  // the form starts from the saved profile, so it waits for it
  if (!user) {
    return null
  }

  return (
    <>
      <UserForm user={user} />
      <section class='mt-16 max-w-xl border-t border-border pt-6'>
        <SubHead>{t('label')}</SubHead>
        <Text class='mt-1'>{t('description')}</Text>
        <div class='mt-6 max-w-60'>
          <LocaleSelect />
        </div>
      </section>
      <UserRemove />
    </>
  )
}
