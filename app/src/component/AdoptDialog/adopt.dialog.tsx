// TODO: need review
'use client'

import { useEffect, useState, type FormEvent, type FunctionComponent } from 'react'

import {
  Button,
  Dialog,
  DialogAction,
  DialogBody,
  DialogDescription,
  DialogHead,
  FormElement,
  FormError,
  FormGroup,
  FormLabel,
  Input,
  InputMask
} from '@hollowsoft/estopinha'
import { HttpStatusCode, isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'

import type { Gender } from '@/type/gender'

import { useCreateAdopter } from '@/http/adopter'
import { useGetCurrentUser } from '@/http/user'

import { DIGITS, digits, international, national } from '@/helper/phone'

type AdoptDialogProps = {
  open: boolean
  pet: {
    id: string
    name: string
    gender: Gender
  }
  // who receives the request: the organization or the person who posted
  poster?: string
  // the phone the poster will call, once the request is sent
  sent?: string
  onSent: (phone: string) => void
  onClose: () => void
}

const NAME = { min: 2, max: 40 }

// the key of the error message to show
const message = (error: unknown): 'limit' | 'gone' | 'fail' => {
  const status = isAxiosError(error) ? error.response?.status : undefined

  if (status === HttpStatusCode.TooManyRequests) {
    return 'limit'
  }

  // the pet stopped being public between opening the page and sending
  if (status === HttpStatusCode.BadRequest || status === HttpStatusCode.NotFound) {
    return 'gone'
  }

  return 'fail'
}

type Translate = ReturnType<typeof useTranslations<'AdoptDialog'>>

export const who = (t: Translate, pet: AdoptDialogProps['pet'], poster?: string) =>
  poster ?? t('poster', { gender: pet.gender, name: pet.name })

// the adopter's side of the request: a name and a phone, no account
export const AdoptDialog: FunctionComponent<AdoptDialogProps> = ({
  open,
  pet,
  poster,
  sent,
  onSent,
  onClose
}: AdoptDialogProps) => {
  const t = useTranslations('AdoptDialog')

  const { data: user } = useGetCurrentUser()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const [submit, setSubmit] = useState(false)

  const { mutate: create, isPending, isError, error: createError, reset } = useCreateAdopter()

  // a signed-in visitor starts from their own name and phone
  const own = user ? national(user.phone.slice(3)) : ''

  useEffect(() => {
    if (user) {
      setName((value) => value || (user.name ?? ''))
      setPhone((value) => value || own)
    }
  }, [user, own])

  const value = name.trim()

  const error = {
    name: value.length < NAME.min,
    phone: digits(phone).length !== DIGITS
  }

  const onCancel = () => {
    if (isPending) {
      return
    }

    setSubmit(false)
    reset()
    onClose()
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmit(true)

    if (error.name || error.phone || isPending) {
      return
    }

    create(
      { name: value, phone: international(phone), pet: pet.id },
      { onSuccess: () => onSent(national(phone)) }
    )
  }

  if (sent) {
    return (
      <Dialog
        open={open}
        onClose={onClose}>
        <div role='status'>
          <DialogHead>{t('sent.head')}</DialogHead>
          <DialogDescription>
            {t.rich('sent.description', {
              poster: who(t, pet, poster),
              phone: sent,
              strong: (chunk) => <span class='font-medium whitespace-nowrap text-primary'>{chunk}</span>
            })}
          </DialogDescription>
        </div>
        <DialogAction>
          <Button
            autoFocus
            onClick={onClose}>
            {t('sent.close')}
          </Button>
        </DialogAction>
      </Dialog>
    )
  }

  return (
    <Dialog
      open={open}
      onClose={onCancel}>
      <form
        noValidate
        onSubmit={onSubmit}
        onChange={() => isError && reset()}>
        <DialogHead>{t('head', { gender: pet.gender, name: pet.name })}</DialogHead>
        <DialogDescription>{t('description', { poster: who(t, pet, poster) })}</DialogDescription>
        <DialogBody>
          <FormGroup>
            <FormElement>
              <FormLabel>{t('name.label')}</FormLabel>
              <Input
                name='name'
                autoComplete='name'
                autoCapitalize='words'
                autoFocus
                maxLength={NAME.max}
                value={name}
                invalid={submit && error.name}
                onChange={(e) => setName(e.target.value)}
              />
              {submit && error.name && <FormError>{t('name.error', { min: NAME.min })}</FormError>}
            </FormElement>
            <FormElement>
              <FormLabel>{t('phone.label')}</FormLabel>
              <InputMask
                mask='(__) _____-____'
                replacement={{ _: /\d/ }}
                name='phone'
                type='tel'
                inputMode='numeric'
                autoComplete='tel-national'
                placeholder='(81) 99999-9999'
                // the mask keeps its own value: it mounts with what was typed, else the user's phone
                key={user?.id ?? 'guest'}
                defaultValue={phone || own}
                invalid={submit && error.phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              {submit && error.phone && <FormError>{t('phone.error')}</FormError>}
            </FormElement>
          </FormGroup>
          {isError && (
            <p
              role='alert'
              class='mt-6 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
              {t(`error.${message(createError)}`)}
            </p>
          )}
        </DialogBody>
        <DialogAction>
          <Button
            plain
            disabled={isPending}
            onClick={onCancel}>
            {t('cancel')}
          </Button>
          <Button
            type='submit'
            disabled={isPending}>
            {isPending ? t('sending') : t('send')}
          </Button>
        </DialogAction>
      </form>
    </Dialog>
  )
}
