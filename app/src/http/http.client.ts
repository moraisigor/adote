// TODO: need review

import HttpClient, {
  AxiosError,
  HttpStatusCode,
  type InternalAxiosRequestConfig,
  type AxiosResponse as Response
} from 'axios'

export type { Response }

// the session lives in httpOnly cookies set by the api, so every call sends credentials
export const client = HttpClient.create({
  baseURL: process.env.NEXT_PUBLIC_API,
  withCredentials: true,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
})

type Request = InternalAxiosRequestConfig & { renew?: boolean }

let renew: Promise<unknown> | null = null

// an expired token gets one silent renew, shared by every call that failed at the same time
client.interceptors.response.use(undefined, async (error: AxiosError) => {
  const request = error.config as Request | undefined

  if (
    error.response?.status !== HttpStatusCode.Unauthorized ||
    !request ||
    request.renew ||
    request.url?.startsWith('/auth')
  ) {
    throw error
  }

  renew ??= client.post('/auth/renew').finally(() => {
    renew = null
  })

  try {
    await renew
  } catch {
    throw error
  }

  return client({ ...request, renew: true } as Request)
})
