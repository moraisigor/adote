// TODO: need review
'use client'

import { useState, type ComponentProps, type FormEvent, type FunctionComponent } from 'react'

import {
  Button,
  FormDescription,
  FormElement,
  FormError,
  FormGroup,
  FormLabel,
  FormLegend,
  FormSet,
  Head,
  Input,
  InputMask,
  Text
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { AvatarImage } from '@/component/AvatarImage'
import { CitySelect } from '@/component/CitySelect'
import { useUpload } from '@/component/PostImage'

import { ImageKind } from '@/type/image'
import type { Location } from '@/type/location'
import type { User } from '@/type/user'

import { useSaveUser, useSaveUserImage } from '@/http/user'

import { key } from '@/helper/image'
import { DIGITS, digits, international, national } from '@/helper/phone'
import { cn } from '@/helper/style'

type UserFormProps = {
  user: User
} & ComponentProps<'form'>

const MIN = 2

const MAX = 20

const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const HANDLE = /^@[\w.]{1,30}$/

const SITE = /^(https?:\/\/)?[^\s/.]+\.\S+$/

// the api stores +55 numbers; the field shows the 11 national digits
const local = (phone?: string) => (phone ? national(digits(phone).slice(-DIGITS)) : '')

// most posters share an instagram handle, so "@abrigo" becomes the profile link the api expects
const link = (value: string) => (HANDLE.test(value) ? `https://instagram.com/${value.slice(1)}` : value)

export const UserForm: FunctionComponent<UserFormProps> = ({
  user,
  class: style,
  ...props
}: UserFormProps) => {
  const t = useTranslations('UserForm')

  const photo = useUpload(ImageKind.USER, user.image ? [user.image] : [])

  const [current] = photo.items

  const [name, setName] = useState(user.name ?? '')
  const [location, setLocation] = useState<Location[]>(user.location ? [user.location] : [])
  const [phone, setPhone] = useState(local(user.contact?.phone))
  const [mail, setMail] = useState(user.contact?.mail ?? '')
  const [social, setSocial] = useState(user.contact?.social ?? '')

  const [submit, setSubmit] = useState(false)
  const [saved, setSaved] = useState(false)

  const { mutateAsync: image, isPending: isImagePending, isError: isImageError } = useSaveUserImage()
  const { mutateAsync: save, isPending: isSavePending, isError: isSaveError } = useSaveUser()

  const pending = isImagePending || isSavePending

  const value = {
    phone: digits(phone),
    mail: mail.trim(),
    social: social.trim()
  }

  const error = {
    name: name.trim().length < MIN,
    phone: value.phone.length > 0 && value.phone.length !== DIGITS,
    mail: value.mail.length > 0 && !MAIL.test(value.mail),
    social: value.social.length > 0 && !HANDLE.test(value.social) && !SITE.test(value.social)
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmit(true)
    setSaved(false)

    if (Object.values(error).some(Boolean) || photo.uploading || photo.failed) {
      return
    }

    // an empty field leaves the contact out, and an empty contact clears it
    const contact = Object.fromEntries(
      Object.entries({
        phone: value.phone && international(value.phone),
        mail: value.mail,
        social: value.social && link(value.social)
      }).filter(([, e]) => e)
    )

    try {
      if (current?.key && current.key !== key(user.image ?? '')) {
        await image(current.key)
      }

      await save({
        name: name.trim(),
        contact: Object.keys(contact).length ? contact : undefined,
        location: location[0]?.id
      })

      setSaved(true)
    } catch {
      // the mutation state shows the error below the actions
    }
  }

  return (
    <form
      {...props}
      noValidate
      class={cn(['max-w-xl', style])}
      onSubmit={onSubmit}
      onChange={() => setSaved(false)}>
      <div class='border-b border-border pb-6'>
        <Head>{t('head')}</Head>
        <Text class='mt-1'>{t('description', { phone: local(user.phone) })}</Text>
      </div>
      <FormSet class='mt-8'>
        <FormLegend>{t('photo.legend')}</FormLegend>
        <div class='mt-3'>
          <AvatarImage
            name={name || user.name}
            item={current}
            onPick={(blob) => photo.add(blob, true)}
            onRetry={() => current && photo.retry(current.id)}
          />
        </div>
        {/* FormError only works inside a FormElement, and this group is a fieldset */}
        {submit && photo.failed && (
          <p
            role='alert'
            class='mt-3 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {t('photo.error')}
          </p>
        )}
      </FormSet>
      <FormSet class='mt-8'>
        <FormGroup>
          <FormElement>
            <FormLabel>{t('name.label')}</FormLabel>
            <Input
              name='name'
              autoComplete='name'
              autoCapitalize='words'
              maxLength={MAX}
              value={name}
              invalid={submit && error.name}
              onChange={(e) => setName(e.target.value)}
            />
            {submit && error.name && <FormError>{t('name.error', { min: MIN, max: MAX })}</FormError>}
          </FormElement>
          <FormElement>
            <FormLabel>{t('city.label')}</FormLabel>
            <FormDescription>{t('city.description')}</FormDescription>
            <CitySelect
              max={1}
              title={t('city.label')}
              value={location}
              onChange={(e) => {
                setLocation(e)
                setSaved(false)
              }}
            />
          </FormElement>
        </FormGroup>
      </FormSet>
      <FormSet class='mt-8'>
        <FormLegend>{t('contact.legend')}</FormLegend>
        <Text class='mt-1'>{t('contact.description')}</Text>
        <FormGroup class='mt-6'>
          <FormElement>
            <FormLabel>{t('phone.label')}</FormLabel>
            <InputMask
              mask='(__) _____-____'
              replacement={{ _: /\d/ }}
              type='tel'
              inputMode='numeric'
              autoComplete='tel-national'
              placeholder='(81) 99999-9999'
              defaultValue={phone}
              invalid={submit && error.phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {submit && error.phone && <FormError>{t('phone.error')}</FormError>}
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
            <FormLabel>{t('social.label')}</FormLabel>
            <Input
              name='social'
              autoCapitalize='none'
              autoComplete='url'
              placeholder={t('social.placeholder')}
              value={social}
              invalid={submit && error.social}
              onChange={(e) => setSocial(e.target.value)}
            />
            {submit && error.social && <FormError>{t('social.error')}</FormError>}
          </FormElement>
        </FormGroup>
      </FormSet>
      <div class='mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row-reverse sm:items-center'>
        <Button
          type='submit'
          disabled={pending || photo.uploading}>
          {pending ? t('saving') : photo.uploading ? t('photo.uploading') : t('save')}
        </Button>
        {isImageError || isSaveError ? (
          <p
            role='alert'
            class='text-base/6 text-red-600 sm:mr-auto sm:text-sm/6 dark:text-red-500'>
            {t('error')}
          </p>
        ) : (
          <p
            role='status'
            class='text-base/6 text-secondary sm:mr-auto sm:text-sm/6'>
            {saved && t('saved')}
          </p>
        )}
      </div>
    </form>
  )
}
