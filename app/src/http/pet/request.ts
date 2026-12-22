import { Gender } from '@/type/gender'
import { Kind } from '@/type/kind'
import { Precision } from '@/type/precision'
import { Size } from '@/type/size'
import { State } from '@/type/state'

export type ListPetRequest = {
  readonly page: number
  readonly amount: number
  readonly organization?: string
}

export type CreatePetRequest = {
  readonly name: string
  readonly image: string
  readonly age: string
  readonly precision: Precision
  readonly kind: Kind
  readonly size: Size
  readonly gender: Gender
  readonly breed: string
  readonly organization?: string
}

export type SavePetRequest = {
  readonly name: string
  readonly age: string
  readonly precision: Precision
  readonly kind: Kind
  readonly size: Size
  readonly gender: Gender
  readonly breed: string
}

export type SavePetStateRequest = {
  readonly state: State
}
