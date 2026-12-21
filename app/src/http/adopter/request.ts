// TODO: need review
export type ListAdopterRequest = {
  readonly page: number
  readonly amount: number
  readonly organization?: string
}

export type AmountAdopterRequest = {
  readonly organization?: string
}

export type CreateAdopterRequest = {
  readonly name: string
  readonly phone: string
  readonly pet: string
}
