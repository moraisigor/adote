// TODO: need review
'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'

import {
  Button,
  FormElement,
  FormError,
  FormGroup,
  FormLabel,
  Head,
  Input,
  Select,
  Text,
  TextArea
} from '@hollowsoft/estopinha'
import { isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'

import { Subject } from '@/type/subject'

import { useCreateMessage } from '@/http/message'

const SUBJECT = [Subject.ADOPTION, Subject.ORGANIZATION, Subject.PROBLEM, Subject.OTHER]

const NAME = { min: 2, max: 40 }

const TEXT = { min: 10, max: 2000 }

const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// the key of the error message to show
const message = (error: unknown): 'limit' | 'fail' => {
  if (isAxiosError(error) && error.response?.status === 429) {
    return 'limit'
  }

  return 'fail'
}

export default function Page() {
  const t = useTranslations('ContactPage')

  const [name, setName] = useState('')
  const [mail, setMail] = useState('')
  const [subject, setSubject] = useState<Subject | ''>('')
  const [text, setText] = useState('')

  const [submit, setSubmit] = useState(false)

  // the address the reply goes to, kept for the confirmation after the form clears
  const [sent, setSent] = useState<string>()

  const done = useRef<HTMLHeadingElement>(null)

  // the form is replaced by the confirmation, so focus follows it there
  useEffect(() => {
    if (sent) {
      done.current?.focus()
    }
  }, [sent])

  const { mutate: create, isPending, isError, error: createError, reset } = useCreateMessage()

  const value = {
    name: name.trim(),
    mail: mail.trim(),
    text: text.trim()
  }

  const error = {
    name: value.name.length < NAME.min,
    mail: !MAIL.test(value.mail),
    subject: !subject,
    text: value.text.length < TEXT.min
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmit(true)

    if (Object.values(error).some(Boolean) || !subject || isPending) {
      return
    }

    create(
      { ...value, subject },
      {
        onSuccess: () => {
          setSent(value.mail)
          setName('')
          setMail('')
          setSubject('')
          setText('')
          setSubmit(false)
        }
      }
    )
  }

  return (
    <div class='mx-auto max-w-7xl px-4 pt-10 pb-24 sm:px-6 sm:pt-16 lg:px-8'>
      {sent ? (
        <div
          role='status'
          class='max-w-xl'>
          <Head
            ref={done}
            tabIndex={-1}
            class='focus:outline-none'>
            {t('sent.head')}
          </Head>
          <Text class='mt-1'>
            {t.rich('sent.text', {
              mail: sent,
              strong: (chunk) => <span class='font-medium text-primary'>{chunk}</span>
            })}
          </Text>
          <Button
            out
            class='mt-6'
            onClick={() => {
              setSent(undefined)
              reset()
            }}>
            {t('sent.again')}
          </Button>
        </div>
      ) : (
        <form
          noValidate
          class='max-w-xl'
          onSubmit={onSubmit}
          onChange={() => isError && reset()}>
          <div class='border-b border-border pb-6'>
            <Head>{t('head')}</Head>
            <Text class='mt-1'>
              {t.rich('description', {
                nowrap: (chunk) => <span class='whitespace-nowrap'>{chunk}</span>
              })}
            </Text>
          </div>
          <FormGroup class='mt-8'>
            <FormElement>
              <FormLabel>{t('name.label')}</FormLabel>
              <Input
                name='name'
                autoComplete='name'
                autoCapitalize='words'
                maxLength={NAME.max}
                value={name}
                invalid={submit && error.name}
                onChange={(e) => setName(e.target.value)}
              />
              {submit && error.name && (
                <FormError>{t('name.error', { min: NAME.min, max: NAME.max })}</FormError>
              )}
            </FormElement>
            <FormElement>
              <FormLabel>{t('mail.label')}</FormLabel>
              <Input
                name='mail'
                type='email'
                autoComplete='email'
                value={mail}
                invalid={submit && error.mail}
                onChange={(e) => setMail(e.target.value)}
              />
              {submit && error.mail && <FormError>{t('mail.error')}</FormError>}
            </FormElement>
            <FormElement>
              <FormLabel>{t('subject.label')}</FormLabel>
              <Select
                name='subject'
                value={subject}
                invalid={submit && error.subject}
                onChange={(e) => setSubject(e.target.value as Subject)}>
                <option
                  value=''
                  disabled>
                  {t('subject.placeholder')}
                </option>
                {SUBJECT.map((e) => (
                  <option
                    key={e}
                    value={e}>
                    {t(`subject.option.${e}`)}
                  </option>
                ))}
              </Select>
              {submit && error.subject && <FormError>{t('subject.error')}</FormError>}
            </FormElement>
            <FormElement>
              <FormLabel>{t('text.label')}</FormLabel>
              <TextArea
                name='text'
                rows={6}
                maxLength={TEXT.max}
                value={text}
                invalid={submit && error.text}
                onChange={(e) => setText(e.target.value)}
              />
              {submit && error.text && <FormError>{t('text.error', { min: TEXT.min })}</FormError>}
            </FormElement>
          </FormGroup>
          <div class='mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row-reverse sm:items-center'>
            <Button
              type='submit'
              disabled={isPending}>
              {isPending ? t('sending') : t('send')}
            </Button>
            {isError && (
              <p
                role='alert'
                class='text-base/6 text-red-600 sm:mr-auto sm:text-sm/6 dark:text-red-500'>
                {t(`error.${message(createError)}`)}
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  )
}
