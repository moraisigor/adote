export type Adopter = {
  readonly id: string
  readonly create: string
  readonly name: string
  readonly phone: string
  readonly pet: {
    readonly id: string
    readonly name: string
  }
}
