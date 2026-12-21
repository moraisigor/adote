// TODO: need review
'use client'

import { useState, type FormEvent, type FunctionComponent } from 'react'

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
  FormLabel,
  Input
} from '@hollowsoft/estopinha'
import { isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'

import type { Organization } from '@/type/organization'

import { useCreateOrganization } from '@/http/organization'

type OrganizationDialogProps = {
  open: boolean
  onClose: () => void
  onCreate: (organization: Organization) => void
}

const MIN = 4

const MAX = 40

export const OrganizationDialog: FunctionComponent<OrganizationDialogProps> = ({
  open,
  onClose,
  onCreate
}: OrganizationDialogProps) => {
  const t = useTranslations('OrganizationDialog')

  const message = (error: unknown) => {
    if (isAxiosError(error) && error.response?.status === 409) {
      return t('conflict')
    }

    return t('error')
  }

  const [name, setName] = useState('')

  const [submit, setSubmit] = useState(false)

  const { mutate: create, isPending, isError, error, reset } = useCreateOrganization()

  const invalid = name.trim().length < MIN

  const clear = () => {
    setName('')
    setSubmit(false)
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

    if (invalid || isPending) {
      return
    }

    create(
      { name: name.trim() },
      {
        onSuccess: (organization) => {
          clear()
          onCreate(organization)
        }
      }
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
          <FormElement>
            <FormLabel>{t('name')}</FormLabel>
            <FormDescription>{t('nameDescription')}</FormDescription>
            <Input
              name='name'
              autoComplete='organization'
              maxLength={MAX}
              autoFocus
              value={name}
              invalid={(submit && invalid) || isError}
              onChange={(e) => {
                setName(e.target.value)
                reset()
              }}
            />
            {submit && invalid ? (
              <FormError>{t('nameInvalid', { min: MIN, max: MAX })}</FormError>
            ) : (
              isError && <FormError>{message(error)}</FormError>
            )}
          </FormElement>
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
            {isPending ? t('creating') : t('create')}
          </Button>
        </DialogAction>
      </form>
    </Dialog>
  )
}
