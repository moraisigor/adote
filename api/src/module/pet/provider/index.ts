import { Injectable } from '@nestjs/common'

import { CreatePetProvider } from './create.pet.provider'
import { GetPetProvider } from './get.pet.provider'
import { ListPetProvider } from './list.pet.provider'
import { RemovePetProvider } from './remove.pet.provider'
import { SaveImagePetProvider } from './save.image.pet.provider'
import { SavePetProvider } from './save.pet.provider'
import { SaveStatePetProvider } from './save.state.pet.provider'

@Injectable()
export class PetProvider {
  constructor(
    readonly get: GetPetProvider,
    readonly list: ListPetProvider,
    readonly create: CreatePetProvider,
    readonly save: SavePetProvider,
    readonly image: SaveImagePetProvider,
    readonly state: SaveStatePetProvider,
    readonly remove: RemovePetProvider
  ) {}
}
