// TODO: need review

import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'
import { HttpStatusCode, isAxiosError } from 'axios'

import type { Post } from '@/type/post'

import type { ListPostRequest, SavePostRequest } from './request'

import { client } from '../http.client'
import { query } from '../query.client'

const invalidate = () =>
  Promise.all(
    ['ListPetPage', 'GetPet', 'ListPostUser', 'ListPostPage'].map((e) =>
      query.invalidateQueries({ queryKey: [e] })
    )
  )

export const useListPost = (request: ListPostRequest) => {
  return useQuery({
    queryFn: () => client.get<Post[]>('/post', { params: request }).then((r) => r.data),
    queryKey: ['ListPost', request]
  })
}

export const useListPostPage = (request: Omit<ListPostRequest, 'page'>) => {
  return useInfiniteQuery({
    queryFn: ({ pageParam }) =>
      client
        .get<Post[]>('/post', {
          params: { ...request, page: pageParam },
          paramsSerializer: { indexes: null }
        })
        .then((r) => r.data),
    queryKey: ['ListPostPage', request],
    initialPageParam: 1,
    getNextPageParam: (last, _, page) => (last.length < request.amount ? undefined : page + 1)
  })
}

export const useGetPost = (id: string) => {
  return useQuery({
    queryFn: () => client.get<Post>(`/post/${id}`).then((r) => r.data),
    queryKey: ['GetPost', id],
    // a pet that is gone or not public answers 404 (400 for a malformed id), which a retry won't change
    retry: (count, error) =>
      !(
        isAxiosError(error) &&
        [HttpStatusCode.BadRequest, HttpStatusCode.NotFound].includes(error.response?.status ?? 0)
      ) && count < 3
  })
}

export const useSavePost = () => {
  return useMutation({
    mutationFn: ({ id, post }: { id: string; post: SavePostRequest }) =>
      client.put<Post>(`/post/${id}`, post).then((r) => r.data),
    mutationKey: ['SavePost'],
    onSuccess: invalidate
  })
}

export const useRemovePost = () => {
  return useMutation({
    mutationFn: (id: string) => client.delete<Post>(`/post/${id}`).then((r) => r.data),
    mutationKey: ['RemovePost']
  })
}
