// TODO: need review
'use client'

import { useCallback, useEffect, useState, type FormEvent } from 'react'

import { useRouter } from 'next/navigation'

import {
  Button,
  FormElement,
  FormError,
  FormLabel,
  Head,
  Input,
  SignLayout,
  Text
} from '@hollowsoft/estopinha'
import { HttpStatusCode, isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'

import { Logo } from '@/component/Logo'

import { useGetCurrentUser, useSaveUser } from '@/http/user'

import { useSignStore } from '@/store/sign.store'

const MIN = 2

const MAX = 20

// the last sign up step: a user without a name lands here until they give one
export default function Page() {
  const t = useTranslations('WelcomePage')

  const router = useRouter()

  const { data: user, error: userError } = useGetCurrentUser()

  const { next, setNext } = useSignStore()

  const leave = useCallback(() => {
    setNext(undefined)
    router.replace(next ?? '/app/home')
  }, [next, setNext, router])

  const [name, setName] = useState('')

  const [submit, setSubmit] = useState(false)

  const { mutate: save, isPending, isError } = useSaveUser()

  const invalid = name.trim().length < MIN

  useEffect(() => {
    if (isAxiosError(userError) && userError.response?.status === HttpStatusCode.Unauthorized) {
      router.replace('/sign')
    }

    if (user?.name) {
      leave()
    }
  }, [user, userError, router, leave])

  // nothing to show until we know this user still needs a name
  if (!user || user.name) {
    return null
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmit(true)

    if (invalid) {
      return
    }

    const { contact, location } = user

    save({ name: name.trim(), contact, location: location?.id }, { onSuccess: leave })
  }

  return (
    <SignLayout>
      <form
        noValidate
        class='w-full max-w-sm'
        onSubmit={onSubmit}>
        <Logo />
        <Head class='mt-8'>{t('title')}</Head>
        <Text class='mt-1'>{t('description')}</Text>
        <FormElement class='mt-8'>
          <FormLabel>{t('name')}</FormLabel>
          <Input
            name='name'
            autoComplete='name'
            autoCapitalize='words'
            maxLength={MAX}
            autoFocus
            value={name}
            invalid={submit && invalid}
            onChange={(e) => setName(e.target.value)}
          />
          {submit && invalid && <FormError>{t('error.length', { min: MIN, max: MAX })}</FormError>}
        </FormElement>
        <Button
          type='submit'
          class='mt-8 w-full'
          disabled={isPending}>
          {isPending ? t('saving') : t('continue')}
        </Button>
        {isError && (
          <p
            role='alert'
            class='mt-3 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {t('error.save')}
          </p>
        )}
      </form>
    </SignLayout>
  )
}
