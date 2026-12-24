// TODO: need review

import { useMutation, useQuery } from '@tanstack/react-query'
import { HttpStatusCode, isAxiosError } from 'axios'

import type { OrganizationUser } from '@/type/organization.user'
import type { Post } from '@/type/post'
import type { SaveUserRequest } from '@/type/save.user.request'
import type { User } from '@/type/user'

import type { ListPostUserRequest } from './request'

import { client } from '../http.client'
import { query } from '../query.client'

export const useGetCurrentUser = () => {
  return useQuery({
    queryFn: () => client.get<User>('/user/current').then((r) => r.data),
    queryKey: ['GetCurrentUser'],
    // a 401 means signed out, not a failure worth retrying
    retry: (count, error) =>
      !(isAxiosError(error) && error.response?.status === HttpStatusCode.Unauthorized) && count < 3
  })
}

export const useListPostUser = (request: ListPostUserRequest) => {
  return useQuery({
    queryFn: () => client.get<Post[]>('/user/post', { params: request }).then((r) => r.data),
    queryKey: ['ListPostUser', request]
  })
}

export const useListOrganizationUser = () => {
  return useQuery({
    queryFn: () =>
      client
        .get<OrganizationUser[]>('/user/organization', { params: { page: 1, amount: 50 } })
        .then((r) => r.data),
    queryKey: ['ListOrganizationUser']
  })
}

export const useSaveUserImage = () => {
  return useMutation({
    mutationFn: (image: string) => client.put<User>('/user/image', { image }).then((r) => r.data),
    mutationKey: ['SaveUserImage'],
    onSuccess: (user) => query.setQueryData(['GetCurrentUser'], user)
  })
}

export const useRemoveUser = () => {
  return useMutation({
    mutationFn: () => client.delete<{ id: string }>('/user').then((r) => r.data),
    mutationKey: ['RemoveUser']
  })
}

// PUT /user replaces the whole profile: callers send every field they want to keep
export const useSaveUser = () => {
  return useMutation({
    mutationFn: (user: SaveUserRequest) => client.put<User>('/user', user).then((r) => r.data),
    mutationKey: ['SaveUser'],
    onSuccess: (user) => query.setQueryData(['GetCurrentUser'], user)
  })
}
