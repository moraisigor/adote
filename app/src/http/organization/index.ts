// TODO: need review

import { useMutation, useQuery } from '@tanstack/react-query'

import { Organization } from '@/type/organization'
import { OrganizationRole } from '@/type/organization.role'
import { OrganizationUser } from '@/type/organization.user'

import { CreateOrganizationRequest, SaveOrganizationRequest } from './request'

import { client } from '../http.client'
import { query } from '../query.client'

export const useListOrganization = () => {
  return useQuery({
    queryFn: () => client.get<Organization[]>('/organization').then((r) => r.data),
    queryKey: ['ListOrganization']
  })
}

export const useGetOrganization = (id: string) => {
  return useQuery({
    queryFn: () => client.get<Organization>(`/organization/${id}`).then((r) => r.data),
    queryKey: ['GetOrganization', id]
  })
}

export const useCreateOrganization = () => {
  return useMutation({
    mutationFn: (organization: CreateOrganizationRequest) =>
      client.post<Organization>('/organization', organization).then((r) => r.data),
    mutationKey: ['CreateOrganization'],
    // in the list right away, so switching to it never sees a list without it
    onSuccess: (organization) =>
      query.setQueryData<OrganizationUser[]>(['ListOrganizationUser'], (list) => [
        ...(list ?? []),
        { ...organization, role: OrganizationRole.MANAGER }
      ])
  })
}

// the sidebar and the organization page read the user's list, so a save lands there, keeping the role
const replace = (organization: Organization) =>
  query.setQueryData<OrganizationUser[]>(['ListOrganizationUser'], (list) =>
    list?.map((e) => (e.id === organization.id ? { ...organization, role: e.role } : e))
  )

export const useSaveOrganization = () => {
  return useMutation({
    // prettier-ignore
    mutationFn: ({ id, organization }: { id: string, organization: SaveOrganizationRequest }) =>
      client.put<Organization>(`/organization/${id}`, organization).then((r) => r.data),
    mutationKey: ['SaveOrganization'],
    onSuccess: replace
  })
}

export const useSaveOrganizationImage = () => {
  return useMutation({
    // prettier-ignore
    mutationFn: ({ id, image }: { id: string, image: string }) =>
      client.put<Organization>(`/organization/${id}/image`, { image }).then((r) => r.data),
    mutationKey: ['SaveOrganizationImage'],
    onSuccess: replace
  })
}

export const useRemoveOrganization = () => {
  return useMutation({
    mutationFn: (id: string) => client.delete<{ id: string }>(`/organization/${id}`).then((r) => r.data),
    mutationKey: ['RemoveOrganization'],
    onSuccess: ({ id }) =>
      query.setQueryData<OrganizationUser[]>(['ListOrganizationUser'], (list) =>
        list?.filter((e) => e.id !== id)
      )
  })
}
