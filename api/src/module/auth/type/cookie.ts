import type { CookieSerializeOptions } from '@fastify/cookie'

export const OPTION: CookieSerializeOptions = {
  path: '/',
  secure: true,
  httpOnly: true,
  sameSite: 'strict'
}

export const RENEW_OPTION: CookieSerializeOptions = Object.assign({}, OPTION, {
  path: '/api/auth'
})
