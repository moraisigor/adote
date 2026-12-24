// TODO: need review

import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'

import type { Pet } from '@/type/pet'

import type { CreatePetRequest, ListPetRequest, SavePetRequest, SavePetStateRequest } from './request'

import { client } from '../http.client'
import { query } from '../query.client'

export const useListPetPage = (request: Omit<ListPetRequest, 'page'>) => {
  return useInfiniteQuery({
    queryFn: ({ pageParam }) =>
      client.get<Pet[]>('/pet', { params: { ...request, page: pageParam } }).then((r) => r.data),
    queryKey: ['ListPetPage', request],
    initialPageParam: 1,
    getNextPageParam: (last, _, page) => (last.length < request.amount ? undefined : page + 1)
  })
}

export const useGetPet = (id: string, enabled: boolean = true) => {
  return useQuery({
    queryFn: () => client.get<Pet>(`/pet/${id}`).then((r) => r.data),
    queryKey: ['GetPet', id],
    enabled
  })
}

export const useCreatePet = () => {
  return useMutation({
    mutationFn: (pet: CreatePetRequest) => client.post<Pet>('/pet', pet).then((r) => r.data),
    mutationKey: ['CreatePet']
  })
}

export const useSavePet = () => {
  return useMutation({
    // prettier-ignore
    mutationFn: ({ id, pet }: { id: string, pet: SavePetRequest}) => client.put<Pet>(`/pet/${id}`, pet).then((r) => r.data),
    mutationKey: ['SavePet']
  })
}

export const useRemovePet = () => {
  return useMutation({
    mutationFn: (id: string) => client.delete<Pet>(`/pet/${id}`).then((r) => r.data),
    mutationKey: ['RemovePet']
  })
}

export const useSavePetImage = () => {
  return useMutation({
    mutationFn: ({ id, image }: { id: string; image: string }) =>
      client.put<Pet>(`/pet/${id}/image`, { image }).then((r) => r.data),
    mutationKey: ['SavePetImage'],
    onSuccess: () =>
      Promise.all(['GetPet', 'ListPetPage'].map((e) => query.invalidateQueries({ queryKey: [e] })))
  })
}

// the state decides what shows in the feed, so every list with posts refetches
export const useSavePetState = () => {
  return useMutation({
    mutationFn: ({ id, pet }: { id: string; pet: SavePetStateRequest }) =>
      client.put<Pet>(`/pet/${id}/state`, pet).then((r) => r.data),
    mutationKey: ['SavePetState'],
    onSuccess: () =>
      Promise.all(
        ['ListPetPage', 'GetPet', 'ListPostUser', 'ListPostPage'].map((e) =>
          query.invalidateQueries({ queryKey: [e] })
        )
      )
  })
}
