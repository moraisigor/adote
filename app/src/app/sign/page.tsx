// TODO: need review
'use client'

import { useEffect, useState, type FormEvent } from 'react'

import {
  Button,
  FormElement,
  FormError,
  FormLabel,
  Head,
  InputMask,
  Link,
  SignLayout,
  Text
} from '@hollowsoft/estopinha'
import { isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'

import { Logo } from '@/component/Logo'

import { useAuthentication } from '@/http/auth'
import { useGetCurrentUser } from '@/http/user'

import { useSignStore } from '@/store/sign.store'

import { DIGITS, digits, international } from '@/helper/phone'

export default function Page() {
  const t = useTranslations('SignPage')

  const message = (error: unknown) => {
    if (isAxiosError(error) && error.response?.status === 429) {
      return t('error.tooMany')
    }

    if (isAxiosError(error) && error.response?.status === 400) {
      return t('error.invalid')
    }

    if (isAxiosError(error) && error.response?.status === 503) {
      return t('error.whatsApp')
    }

    return t('error.default')
  }

  const router = useRouter()

  const { data: user } = useGetCurrentUser()

  const { phone: saved, next, setPhone, setNext } = useSignStore()

  const [phone, setValue] = useState(saved ?? '')

  const [submit, setSubmit] = useState(false)

  const { mutate: send, isPending, isError, error } = useAuthentication()

  const invalid = digits(phone).length !== DIGITS

  // only a path inside the app, so the link can't send the visitor to another site
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('next')

    if (value?.startsWith('/') && !value.startsWith('//')) {
      setNext(value)
    }
  }, [setNext])

  // already signed in: nothing to do here
  useEffect(() => {
    if (user) {
      router.replace(next ?? '/app/home')
    }
  }, [user, next, router])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmit(true)

    if (invalid) {
      return
    }

    send(international(phone), {
      onSuccess: () => {
        setPhone(phone)
        router.push('/verify')
      }
    })
  }

  return (
    <SignLayout>
      <form
        noValidate
        class='w-full max-w-sm'
        onSubmit={onSubmit}>
        <Link
          href='/'
          aria-label={t('home')}
          class='inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'>
          <Logo />
        </Link>
        <Head class='mt-8'>{t('title')}</Head>
        <Text class='mt-1'>{t('description')}</Text>
        <FormElement class='mt-8'>
          <FormLabel>{t('phone')}</FormLabel>
          <InputMask
            mask='(__) _____-____'
            replacement={{ _: /\d/ }}
            type='tel'
            inputMode='numeric'
            autoComplete='tel-national'
            placeholder='(81) 99999-9999'
            autoFocus
            defaultValue={saved}
            invalid={(submit && invalid) || isError}
            onChange={(e) => setValue(e.target.value)}
          />
          {submit && invalid ? (
            <FormError>{t('error.required')}</FormError>
          ) : (
            isError && <FormError>{message(error)}</FormError>
          )}
        </FormElement>
        <Button
          type='submit'
          class='mt-8 w-full'
          disabled={isPending}>
          {isPending ? t('sending') : t('send')}
        </Button>
      </form>
    </SignLayout>
  )
}
