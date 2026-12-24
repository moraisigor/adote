import { useQuery } from '@tanstack/react-query'

import type { Breed } from '@/type/breed'
import { Kind } from '@/type/kind'

import { client } from '../http.client'

export const useListBreed = (kind: Kind, enable: boolean = true) => {
  return useQuery({
    queryFn: () => client.get<Breed[]>('/breed', { params: { kind } }).then((r) => r.data),
    queryKey: ['ListBreed', kind],
    retry: 1,
    enabled: enable
  })
}
