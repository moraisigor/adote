// TODO: need review
'use client'

import { useEffect, useState, type FormEvent } from 'react'

import {
  Button,
  FormElement,
  FormError,
  FormLabel,
  Head,
  Input,
  Link,
  SignLayout,
  Strong,
  Text
} from '@hollowsoft/estopinha'
import { isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'

import { Logo } from '@/component/Logo'

import { useAuthentication, useVerification } from '@/http/auth'

import { useSignStore } from '@/store/sign.store'

import { digits, international, national } from '@/helper/phone'

const LENGTH = 6

const WAIT = 60

export default function Page() {
  const t = useTranslations('VerifyPage')

  const message = (error: unknown) => {
    if (isAxiosError(error) && error.response?.status === 429) {
      return t('error.tooMany')
    }

    if (isAxiosError(error) && (error.response?.status === 401 || error.response?.status === 400)) {
      return t('error.invalid')
    }

    return t('error.default')
  }

  const router = useRouter()

  const { phone, setPhone } = useSignStore()

  const [code, setCode] = useState('')

  const [wait, setWait] = useState(WAIT)

  const { mutate: verify, isPending, isError, error, reset } = useVerification()

  const {
    mutate: resend,
    isPending: isResendPending,
    isError: isResendError,
    error: resendError
  } = useAuthentication()

  // the phone only exists in memory: a reload or a direct visit starts over
  useEffect(() => {
    if (!phone) {
      router.replace('/sign')
    }
  }, [phone, router])

  useEffect(() => {
    if (wait <= 0) {
      return
    }

    const timer = setTimeout(() => setWait((value) => value - 1), 1000)

    return () => clearTimeout(timer)
  }, [wait])

  if (!phone) {
    return null
  }

  const send = (value: string) => {
    if (value.length !== LENGTH || isPending) {
      return
    }

    verify(
      { phone: international(phone), code: value },
      {
        onSuccess: () => {
          setPhone(undefined)
          router.replace('/welcome')
        }
      }
    )
  }

  const onChange = (value: string) => {
    const next = digits(value).slice(0, LENGTH)

    setCode(next)
    reset()

    // the 6th digit, typed or pasted from the whatsapp message, signs in right away
    if (next.length === LENGTH) {
      send(next)
    }
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    send(code)
  }

  const onResend = () => {
    resend(international(phone), { onSuccess: () => setWait(WAIT) })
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
        <Text class='mt-1'>
          {t.rich('description', {
            length: LENGTH,
            phone: national(phone),
            strong: (chunk) => <Strong class='whitespace-nowrap'>{chunk}</Strong>
          })}
        </Text>
        <FormElement class='mt-8'>
          <FormLabel>{t('code')}</FormLabel>
          <Input
            name='code'
            type='text'
            inputMode='numeric'
            autoComplete='one-time-code'
            maxLength={LENGTH}
            autoFocus
            value={code}
            invalid={isError}
            class='[&_input]:tracking-[0.4em] [&_input]:tabular-nums'
            onChange={(e) => onChange(e.target.value)}
          />
          {isError && <FormError>{message(error)}</FormError>}
        </FormElement>
        <Button
          type='submit'
          class='mt-8 w-full'
          disabled={isPending || code.length !== LENGTH}>
          {isPending ? t('signingIn') : t('signIn')}
        </Button>
        <div class='mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
          <Button
            plain
            disabled={wait > 0 || isResendPending}
            onClick={onResend}>
            {wait > 0 ? t('resendIn', { wait }) : isResendPending ? t('resending') : t('resend')}
          </Button>
          <Button
            plain
            href='/sign'>
            {t('change')}
          </Button>
        </div>
        {isResendError && (
          <p
            role='alert'
            class='mt-3 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {isAxiosError(resendError) && resendError.response?.status === 429
              ? t('error.resendTooMany')
              : isAxiosError(resendError) && resendError.response?.status === 503
                ? t('error.resendWhatsApp')
                : t('error.resend')}
          </p>
        )}
      </form>
    </SignLayout>
  )
}
