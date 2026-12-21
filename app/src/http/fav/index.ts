// TODO: need review
import { useInfiniteQuery, useMutation } from '@tanstack/react-query'

import type { Post } from '@/type/post'
import type { User } from '@/type/user'

import { client } from '../http.client'
import { query } from '../query.client'

// the saved state lives on the current user, so it flips at once and rolls back if the request fails
const toggle = (id: string, saved: boolean) => {
  const previous = query.getQueryData<User>(['GetCurrentUser'])

  if (previous) {
    const fav = previous.fav.filter((e) => e !== id)

    query.setQueryData<User>(['GetCurrentUser'], { ...previous, fav: saved ? [...fav, id] : fav })
  }

  return previous
}

const rollback = (previous?: User) => {
  if (previous) {
    query.setQueryData(['GetCurrentUser'], previous)
  }
}

export const useAddFav = () => {
  return useMutation({
    mutationFn: (id: string) => client.post<{ id: string }>(`/user/fav/${id}`).then((r) => r.data),
    mutationKey: ['AddFav'],
    onSettled: () => query.invalidateQueries({ queryKey: ['ListFavPage'] }),
    onMutate: (id) => toggle(id, true),
    onError: (_, __, previous) => rollback(previous)
  })
}

export const useRemoveFav = () => {
  return useMutation({
    mutationFn: (id: string) => client.delete<{ id: string }>(`/user/fav/${id}`).then((r) => r.data),
    mutationKey: ['RemoveFav'],
    onSettled: () => query.invalidateQueries({ queryKey: ['ListFavPage'] }),
    onMutate: (id) => toggle(id, false),
    onError: (_, __, previous) => rollback(previous)
  })
}

// only pets that are still public come back
export const useListFavPage = (amount: number) => {
  return useInfiniteQuery({
    queryFn: ({ pageParam }) =>
      client.get<Post[]>('/user/fav', { params: { amount, page: pageParam } }).then((r) => r.data),
    queryKey: ['ListFavPage', amount],
    initialPageParam: 1,
    getNextPageParam: (last, _, page) => (last.length < amount ? undefined : page + 1)
  })
}
