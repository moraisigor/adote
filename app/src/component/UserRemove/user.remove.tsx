// TODO: need review
'use client'

import { useState, type FunctionComponent } from 'react'

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Button,
  SubHead,
  Text
} from '@hollowsoft/estopinha'

import { useExpire } from '@/http/auth'
import { useRemoveUser } from '@/http/user'

import { useOrganizationStore } from '@/store/organization.store'

export const UserRemove: FunctionComponent = () => {
  const [open, setOpen] = useState(false)

  const { setCurrent } = useOrganizationStore()

  const { mutate: remove, isPending, isError, reset } = useRemoveUser()
  const { mutate: expire, isPending: isExpirePending } = useExpire()

  const pending = isPending || isExpirePending

  const onClose = () => {
    if (!pending) {
      reset()
      setOpen(false)
    }
  }

  // a full load drops every cached query of the deleted account
  const onRemove = () =>
    remove(undefined, {
      onSuccess: () =>
        expire(undefined, {
          onSettled: () => {
            setCurrent(undefined)
            window.location.replace('/')
          }
        })
    })

  return (
    <section class='mt-16 max-w-xl border-t border-border pt-6'>
      <SubHead>Excluir conta</SubHead>
      <Text class='mt-1'>Apaga sua conta e tudo o que você publicou. Não dá para desfazer.</Text>
      <Button
        out
        class='mt-6'
        onClick={() => setOpen(true)}>
        Excluir conta
      </Button>
      <Alert
        open={open}
        onClose={onClose}>
        <AlertTitle>Excluir sua conta?</AlertTitle>
        <AlertDescription>
          Seus pets, posts e pedidos de adoção serão apagados, e você sai das organizações. As organizações em
          que você é o único gestor também serão apagadas, com os pets delas. Não dá para desfazer.
        </AlertDescription>
        {isError && (
          <p
            role='alert'
            class='mt-4 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            Não foi possível excluir a conta. Tente de novo.
          </p>
        )}
        <AlertAction>
          <Button
            plain
            disabled={pending}
            onClick={onClose}>
            Cancelar
          </Button>
          <Button
            disabled={pending}
            onClick={onRemove}>
            {pending ? 'Excluindo…' : 'Excluir conta'}
          </Button>
        </AlertAction>
      </Alert>
    </section>
  )
}
