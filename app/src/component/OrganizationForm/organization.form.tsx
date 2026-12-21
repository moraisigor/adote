// TODO: need review
'use client'

import { useState, type FormEvent, type FunctionComponent } from 'react'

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
import { isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'

import { AvatarImage } from '@/component/AvatarImage'
import { CitySelect } from '@/component/CitySelect'
import { useUpload } from '@/component/PostImage'

import { ImageKind } from '@/type/image'
import type { Location } from '@/type/location'
import type { OrganizationUser } from '@/type/organization.user'

import { useSaveOrganization, useSaveOrganizationImage } from '@/http/organization'

import { cnpj, DOCUMENT } from '@/helper/document'
import { key } from '@/helper/image'
import { DIGITS, digits, international, national } from '@/helper/phone'

type OrganizationFormProps = {
  organization: OrganizationUser
}

const MIN = 4

const MAX = 40

const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const HANDLE = /^@[\w.]{1,30}$/

const SITE = /^(https?:\/\/)?[^\s/.]+\.\S+$/

// the api stores +55 numbers; the field shows the 11 national digits
const local = (phone?: string) => (phone ? national(digits(phone).slice(-DIGITS)) : '')

// most shelters share an instagram handle, so "@abrigo" becomes the profile link the api expects
const link = (value: string) => (HANDLE.test(value) ? `https://instagram.com/${value.slice(1)}` : value)

export const OrganizationForm: FunctionComponent<OrganizationFormProps> = ({
  organization
}: OrganizationFormProps) => {
  const t = useTranslations('OrganizationForm')

  const { id } = organization

  const photo = useUpload(ImageKind.ORGANIZATION, organization.image ? [organization.image] : [])

  const [current] = photo.items

  const [name, setName] = useState(organization.name)
  const [location, setLocation] = useState<Location[]>(organization.location ? [organization.location] : [])
  const [document, setDocument] = useState(organization.document ? cnpj(organization.document) : '')
  const [phone, setPhone] = useState(local(organization.contact?.phone))
  const [mail, setMail] = useState(organization.contact?.mail ?? '')
  const [social, setSocial] = useState(organization.contact?.social ?? '')

  const [submit, setSubmit] = useState(false)
  const [saved, setSaved] = useState(false)

  const {
    mutateAsync: image,
    isPending: isImagePending,
    isError: isImageError,
    reset: resetImage
  } = useSaveOrganizationImage()
  const {
    mutateAsync: save,
    isPending: isSavePending,
    isError: isSaveError,
    error: saveError,
    reset: resetSave
  } = useSaveOrganization()

  const pending = isImagePending || isSavePending

  const value = {
    document: digits(document),
    phone: digits(phone),
    mail: mail.trim(),
    social: social.trim()
  }

  const error = {
    name: name.trim().length < MIN,
    document: value.document.length > 0 && value.document.length !== DOCUMENT,
    phone: value.phone.length > 0 && value.phone.length !== DIGITS,
    mail: value.mail.length > 0 && !MAIL.test(value.mail),
    social: value.social.length > 0 && !HANDLE.test(value.social) && !SITE.test(value.social)
  }

  // name and cnpj are unique across organizations
  const message = (error: unknown) =>
    isAxiosError(error) && error.response?.status === 409 ? t('error.conflict') : t('error.save')

  const onChange = () => {
    setSaved(false)
    resetImage()
    resetSave()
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
      if (current?.key && current.key !== key(organization.image ?? '')) {
        await image({ id, image: current.key })
      }

      // a put replaces the whole organization: every field it keeps goes in the body
      await save({
        id,
        organization: {
          name: name.trim(),
          document: value.document || undefined,
          contact: Object.keys(contact).length ? contact : undefined,
          location: location[0]?.id
        }
      })

      setSaved(true)
    } catch {
      // the mutation state shows the error below the actions
    }
  }

  return (
    <form
      noValidate
      class='max-w-xl'
      onSubmit={onSubmit}
      onChange={onChange}>
      <div class='border-b border-border pb-6'>
        <Head>{t('head')}</Head>
        <Text class='mt-1'>{t('description')}</Text>
      </div>
      <FormSet class='mt-8'>
        <FormLegend>{t('logo.legend')}</FormLegend>
        <div class='mt-3'>
          <AvatarImage
            square
            name={name || organization.name}
            item={current}
            onPick={(blob) => {
              photo.add(blob, true)
              onChange()
            }}
            onRetry={() => current && photo.retry(current.id)}
          />
        </div>
        {/* FormError only works inside a FormElement, and this group is a fieldset */}
        {submit && photo.failed && (
          <p
            role='alert'
            class='mt-3 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {t('logo.error')}
          </p>
        )}
      </FormSet>
      <FormSet class='mt-8'>
        <FormGroup>
          <FormElement>
            <FormLabel>{t('name.label')}</FormLabel>
            <FormDescription>{t('name.description')}</FormDescription>
            <Input
              name='name'
              autoComplete='organization'
              maxLength={MAX}
              value={name}
              invalid={submit && error.name}
              onChange={(e) => setName(e.target.value)}
            />
            {submit && error.name && (
              <FormError>{t('name.error', { min: MIN, max: MAX })}</FormError>
            )}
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
                onChange()
              }}
            />
          </FormElement>
          <FormElement>
            <FormLabel>{t('document.label')}</FormLabel>
            <FormDescription>{t('document.description')}</FormDescription>
            <InputMask
              mask='__.___.___/____-__'
              replacement={{ _: /\d/ }}
              inputMode='numeric'
              placeholder='00.000.000/0000-00'
              defaultValue={document}
              invalid={submit && error.document}
              onChange={(e) => setDocument(e.target.value)}
            />
            {submit && error.document && <FormError>{t('document.error')}</FormError>}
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
          {pending ? t('saving') : photo.uploading ? t('logo.uploading') : t('save')}
        </Button>
        {isImageError || isSaveError ? (
          <p
            role='alert'
            class='text-base/6 text-red-600 sm:mr-auto sm:text-sm/6 dark:text-red-500'>
            {isSaveError ? message(saveError) : t('error.logo')}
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
