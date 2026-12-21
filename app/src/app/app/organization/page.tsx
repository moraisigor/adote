// TODO: need review
'use client'

import { useEffect } from 'react'

import { useRouter } from 'next/navigation'

import { OrganizationDetail } from '@/component/OrganizationDetail'
import { OrganizationForm } from '@/component/OrganizationForm'
import { OrganizationRemove } from '@/component/OrganizationRemove'

import { OrganizationRole } from '@/type/organization.role'

import { useListOrganizationUser } from '@/http/user'

import { useOrganizationStore } from '@/store/organization.store'

export default function Page() {
  const router = useRouter()

  const { data: list } = useListOrganizationUser()

  const { current: id } = useOrganizationStore()

  const organization = list?.find((e) => e.id === id)

  // acting as themselves, the user has no organization to show
  useEffect(() => {
    if (list && !organization) {
      router.replace('/app/home')
    }
  }, [list, organization, router])

  if (!organization) {
    return null
  }

  if (organization.role !== OrganizationRole.MANAGER) {
    return <OrganizationDetail organization={organization} />
  }

  // keyed: switching organizations starts the form over from the other one's data
  return (
    <>
      <OrganizationForm
        key={organization.id}
        organization={organization}
      />
      <OrganizationRemove organization={organization} />
    </>
  )
}
