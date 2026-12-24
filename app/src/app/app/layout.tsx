// TODO: need review
'use client'

import { useCallback, useEffect, useState, type ReactNode } from 'react'

import { useRouter } from 'next/navigation'

import { SideBarLayout } from '@hollowsoft/estopinha'
import { HttpStatusCode, isAxiosError } from 'axios'

import { OrganizationDialog } from '@/component/OrganizationDialog'
import { OrganizationNotice } from '@/component/OrganizationNotice'

import type { Organization } from '@/type/organization'
import { OrganizationState } from '@/type/organization.state'

import { useExpire } from '@/http/auth'
import { useGetCurrentUser, useListOrganizationUser } from '@/http/user'

import { useOrganizationStore } from '@/store/organization.store'

import { NavBarMenu } from './nav.bar.menu'
import { SideBarMenu } from './side.bar.menu'

export default function Layout({ children }: { children: ReactNode }) {
  const router = useRouter()

  const { data: user, error } = useGetCurrentUser()

  const { mutate: expire } = useExpire()

  // no session (or it could not be renewed): back to sign in; no name yet: finish sign up first
  useEffect(() => {
    if (isAxiosError(error) && error.response?.status === HttpStatusCode.Unauthorized) {
      router.replace('/sign')
    }

    if (user && !user.name) {
      router.replace('/welcome')
    }
  }, [error, user, router])

  const onSignOut = useCallback(
    () => expire(undefined, { onSettled: () => router.replace('/sign') }),
    [expire, router]
  )

  const { data: list } = useListOrganizationUser()

  const { current: id, setCurrent } = useOrganizationStore()

  // only an active organization can be acted as
  const current = list?.find((e) => e.id === id && e.state === OrganizationState.APPROVE)

  // the saved organization is gone, not active, or someone else's (left it, or another sign in): back to personal
  useEffect(() => {
    if (id && list && !current) {
      setCurrent(undefined)
    }
  }, [id, list, current, setCurrent])

  const [create, setCreate] = useState(false)

  // an organization in review or rejected opens its notice instead of becoming current
  const [notice, setNotice] = useState<Organization>()
  const [open, setOpen] = useState(false)

  const onOrganizationChange = useCallback(
    (id?: string) => {
      const organization = list?.find((e) => e.id === id)

      if (organization && organization.state !== OrganizationState.APPROVE) {
        setNotice(organization)
        setOpen(true)

        return
      }

      setCurrent(id)
    },
    [list, setCurrent]
  )

  // a user without a name is on the way to /welcome; don't flash the app first
  if (user && !user.name) {
    return null
  }

  return (
    <SideBarLayout
      nav={
        <NavBarMenu
          user={user}
          onSignOut={onSignOut}
        />
      }
      side={
        <SideBarMenu
          user={user}
          current={current}
          organization={list}
          onOrganizationChange={onOrganizationChange}
          onOrganizationCreate={() => setCreate(true)}
          onSignOut={onSignOut}
        />
      }>
      {children}
      <OrganizationDialog
        open={create}
        onClose={() => setCreate(false)}
      />
      <OrganizationNotice
        open={open}
        organization={notice}
        onClose={() => setOpen(false)}
      />
    </SideBarLayout>
  )
}
