// TODO: need review
'use client'

import { useEffect, useState, type FormEvent, type FunctionComponent } from 'react'

import { CheckIcon } from '@heroicons/react/16/solid'
import {
  Button,
  Dialog,
  DialogAction,
  DialogBody,
  DialogDescription,
  DialogHead,
  FormDescription,
  FormElement,
  FormError,
  FormGroup,
  FormLabel,
  Input,
  InputMask
} from '@hollowsoft/estopinha'
import { HttpStatusCode, isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'

import type { Organization } from '@/type/organization'

import { useCreateOrganization, useKeyOrganization } from '@/http/organization'

import { check, clean } from '@/helper/document'
import { KEY, MAX as KEY_MAX, MIN as KEY_MIN, suggest } from '@/helper/key'

type OrganizationDialogProps = {
  open: boolean
  onClose: () => void
}

const MIN = 4

const MAX = 40

// the availability check waits for a pause in typing
const WAIT = 400

const status = (error: unknown) => (isAxiosError(error) ? error.response?.status : undefined)

// a new organization goes to the platform manager for review, so the dialog ends on "sent for review", not on the organization
export const OrganizationDialog: FunctionComponent<OrganizationDialogProps> = ({
  open,
  onClose
}: OrganizationDialogProps) => {
  const t = useTranslations('OrganizationDialog')

  const [name, setName] = useState('')
  const [key, setKey] = useState('')
  const [document, setDocument] = useState('')

  // the key follows the name until it is typed by hand
  const [typed, setTyped] = useState(false)

  const [wait, setWait] = useState('')

  const [submit, setSubmit] = useState(false)

  const [sent, setSent] = useState<Organization>()

  const { mutate: create, isPending, isError, error, reset } = useCreateOrganization()

  useEffect(() => {
    const timer = setTimeout(() => setWait(key), WAIT)

    return () => clearTimeout(timer)
  }, [key])

  const valid = {
    name: name.trim().length >= MIN,
    key: key.length >= KEY_MIN && KEY.test(key),
    document: check(clean(document))
  }

  const {
    data: available,
    isFetching,
    error: keyError
  } = useKeyOrganization(valid.key && wait === key ? key : '')

  const checking = valid.key && (wait !== key || isFetching)

  // a reserved key answers 400
  const reserved = valid.key && !checking && status(keyError) === HttpStatusCode.BadRequest
  const taken = valid.key && !checking && available === false

  const clear = () => {
    setName('')
    setKey('')
    setDocument('')
    setTyped(false)
    setSubmit(false)
    setSent(undefined)
    reset()
  }

  const onCancel = () => {
    if (isPending) {
      return
    }

    clear()
    onClose()
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmit(true)

    if (!valid.name || !valid.key || !valid.document || checking || reserved || taken || isPending) {
      return
    }

    create({ name: name.trim(), key, document: clean(document) }, { onSuccess: setSent })
  }

  const keyMessage = () => {
    if (submit && !valid.key) {
      return <FormError>{t('key.invalid', { min: KEY_MIN, max: KEY_MAX })}</FormError>
    }

    if (reserved) {
      return <FormError>{t('key.reserved')}</FormError>
    }

    if (taken) {
      return <FormError>{t('key.taken')}</FormError>
    }

    if (checking) {
      return <FormDescription>{t('key.checking')}</FormDescription>
    }

    if (valid.key && available) {
      return (
        <FormDescription class='flex items-center gap-1.5'>
          <CheckIcon class='size-4 shrink-0' />
          {t('key.available')}
        </FormDescription>
      )
    }

    return null
  }

  if (sent) {
    return (
      <Dialog
        open={open}
        onClose={onCancel}>
        <DialogHead>{t('sent.title')}</DialogHead>
        <DialogDescription>{t('sent.description', { name: sent.name })}</DialogDescription>
        <DialogAction>
          <Button onClick={onCancel}>{t('sent.close')}</Button>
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
        onSubmit={onSubmit}>
        <DialogHead>{t('title')}</DialogHead>
        <DialogDescription>{t('description')}</DialogDescription>
        <DialogBody>
          <FormGroup>
            <FormElement>
              <FormLabel>{t('name.label')}</FormLabel>
              <FormDescription>{t('name.description')}</FormDescription>
              <Input
                name='name'
                autoComplete='organization'
                maxLength={MAX}
                autoFocus
                value={name}
                invalid={submit && !valid.name}
                onChange={(e) => {
                  setName(e.target.value)

                  if (!typed) {
                    setKey(suggest(e.target.value))
                  }

                  reset()
                }}
              />
              {submit && !valid.name && <FormError>{t('name.invalid', { min: MIN, max: MAX })}</FormError>}
            </FormElement>
            <FormElement>
              <FormLabel>{t('key.label')}</FormLabel>
              <FormDescription>{t('key.description')}</FormDescription>
              <Input
                name='key'
                autoComplete='off'
                autoCapitalize='none'
                spellCheck={false}
                maxLength={KEY_MAX}
                value={key}
                invalid={(submit && !valid.key) || reserved || taken}
                onChange={(e) => {
                  // emptied, it follows the name again
                  setTyped(e.target.value.length > 0)
                  setKey(e.target.value.toLowerCase())
                  reset()
                }}
              />
              {keyMessage()}
            </FormElement>
            <FormElement>
              <FormLabel>{t('document.label')}</FormLabel>
              <FormDescription>{t('document.description')}</FormDescription>
              <InputMask
                name='document'
                mask='xx.xxx.xxx/xxxx-dd'
                replacement={{ x: /[0-9a-z]/i, d: /\d/ }}
                autoComplete='off'
                autoCapitalize='characters'
                spellCheck={false}
                placeholder='00.000.000/0000-00'
                class='uppercase tabular-nums'
                invalid={submit && !valid.document}
                onChange={(e) => {
                  setDocument(e.target.value)
                  reset()
                }}
              />
              {submit && !valid.document && (
                <FormError>{document ? t('document.invalid') : t('document.required')}</FormError>
              )}
            </FormElement>
          </FormGroup>
          {isError && (
            <p
              role='alert'
              class='mt-6 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
              {status(error) === HttpStatusCode.Conflict ? t('conflict') : t('error')}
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
