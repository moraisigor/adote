// TODO: need review
import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'

import type { Adopter } from '@/type/adopter'

import type { AmountAdopterRequest, CreateAdopterRequest, ListAdopterRequest } from './request'

import { client } from '../http.client'

export const useListAdopter = (request: ListAdopterRequest) => {
  return useQuery({
    queryFn: () => client.get<Adopter[]>('/adopter', { params: request }).then((r) => r.data),
    queryKey: ['ListAdopter', request]
  })
}

export const useListAdopterPage = (request: Omit<ListAdopterRequest, 'page'>) => {
  return useInfiniteQuery({
    queryFn: ({ pageParam }) =>
      client.get<Adopter[]>('/adopter', { params: { ...request, page: pageParam } }).then((r) => r.data),
    queryKey: ['ListAdopterPage', request],
    initialPageParam: 1,
    getNextPageParam: (last, _, page) => (last.length < request.amount ? undefined : page + 1)
  })
}

export const useAmountAdopter = (request: AmountAdopterRequest) => {
  return useQuery({
    queryFn: () =>
      client.get<{ count: number }>('/adopter/count', { params: request }).then((r) => r.data.count),
    queryKey: ['AmountAdopter', request]
  })
}

// public: an adopter asks for a pet without an account
export const useCreateAdopter = () => {
  return useMutation({
    mutationFn: (adopter: CreateAdopterRequest) =>
      client.post<Adopter>('/adopter', adopter).then((r) => r.data),
    mutationKey: ['CreateAdopter']
  })
}
