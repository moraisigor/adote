import type { AdopterView } from './repository/adopter.schema'

class PetAdopterResponse {
  readonly id: string
  readonly name: string

  constructor(pet: NonNullable<AdopterView['pet']>) {
    this.id = pet.id
    this.name = pet.name
  }
}

export class AdopterResponse {
  readonly id: string
  readonly create: Date
  readonly name: string
  readonly phone: string
  readonly pet: PetAdopterResponse

  constructor(adopter: AdopterView) {
    const { pet } = adopter

    this.id = adopter.id
    this.create = adopter.create
    this.name = adopter.name
    this.phone = adopter.phone
    this.pet = new PetAdopterResponse(pet)
  }
}

export class AmountAdopterResponse {
  readonly amount: number

  constructor(amount: number) {
    this.amount = amount
  }
}
