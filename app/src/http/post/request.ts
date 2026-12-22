import type { Age } from '@/type/age'
import type { Gender } from '@/type/gender'
import type { Kind } from '@/type/kind'

export type ListPostRequest = {
  readonly page: number
  readonly amount: number
  readonly age?: Age
  readonly kind?: Kind
  readonly gender?: Gender
  readonly location?: string[]
  readonly organization?: string
}

export type SavePostRequest = {
  readonly image: string[]
  readonly location: string
}
