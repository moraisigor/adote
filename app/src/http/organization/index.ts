// TODO: need review

import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'

import type { Organization } from '@/type/organization'
import type { ReviewOrganization } from '@/type/organization.review'
import { OrganizationRole } from '@/type/organization.role'
import type { OrganizationUser } from '@/type/organization.user'

import type {
  CreateOrganizationRequest,
  ListReviewOrganizationRequest,
  SaveOrganizationRequest,
  SaveOrganizationStateRequest
} from './request'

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
    // in the menu right away, marked as in review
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

// false when another organization has the key; a malformed or reserved key answers 400
export const useKeyOrganization = (value: string) => {
  return useQuery({
    queryFn: () =>
      client
        .get<{ available: boolean }>('/organization/key', { params: { value } })
        .then((r) => r.data.available),
    queryKey: ['KeyOrganization', value],
    enabled: value.length > 0,
    retry: false,
    staleTime: 30_000
  })
}

// platform manager: organizations waiting for review, oldest first
export const useListReviewOrganizationPage = (
  request: Omit<ListReviewOrganizationRequest, 'page'>,
  enabled: boolean
) => {
  return useInfiniteQuery({
    queryFn: ({ pageParam }) =>
      client
        .get<ReviewOrganization[]>('/organization/review', { params: { ...request, page: pageParam } })
        .then((r) => r.data),
    queryKey: ['ListReviewOrganizationPage', request],
    enabled,
    initialPageParam: 1,
    getNextPageParam: (last, _, page) => (last.length < request.amount ? undefined : page + 1)
  })
}

export const useAmountReviewOrganization = (enabled: boolean) => {
  return useQuery({
    queryFn: () => client.get<{ amount: number }>('/organization/review/amount').then((r) => r.data.amount),
    queryKey: ['AmountReviewOrganization'],
    enabled
  })
}

// platform manager: activates or rejects; the queue and its count refetch
export const useSaveOrganizationState = () => {
  return useMutation({
    // prettier-ignore
    mutationFn: ({ id, organization }: { id: string, organization: SaveOrganizationStateRequest }) =>
      client.put<Organization>(`/organization/${id}/state`, organization).then((r) => r.data),
    mutationKey: ['SaveOrganizationState'],
    onSuccess: () =>
      Promise.all([
        query.invalidateQueries({ queryKey: ['ListReviewOrganizationPage'] }),
        query.invalidateQueries({ queryKey: ['AmountReviewOrganization'] })
      ])
  })
}
