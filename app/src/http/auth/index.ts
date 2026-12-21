// TODO: need review

import { useMutation } from '@tanstack/react-query'

import type { VerifyRequest } from './request'

import { client } from '../http.client'
import { query } from '../query.client'

export const useAuthentication = () => {
  return useMutation({
    mutationFn: (phone: string) => client.post<void>('/auth', { phone }).then(() => undefined),
    mutationKey: ['Authentication']
  })
}

export const useVerification = () => {
  return useMutation({
    mutationFn: (request: VerifyRequest) => client.post<void>('/auth/verify', request).then(() => undefined),
    mutationKey: ['Verification'],
    onSuccess: () => query.invalidateQueries({ queryKey: ['GetCurrentUser'] })
  })
}

export const useExpire = () => {
  return useMutation({
    mutationFn: () => client.post<void>('/auth/expire').then(() => undefined),
    mutationKey: ['Expire'],
    onSettled: () => query.clear()
  })
}
