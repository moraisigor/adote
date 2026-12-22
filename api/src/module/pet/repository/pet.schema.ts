import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'

import { SchemaTypes, type HydratedDocument, type MergeType, type Types } from 'mongoose'
import lean from 'mongoose-lean-virtuals'

import type { BreedDocument } from '@/module/breed/repository/breed.schema'
import { Kind } from '@/module/breed/type/kind'
import type { LocationDocument } from '@/module/location/repository/location.schema'
import type { OrganizationDocument } from '@/module/organization/repository/organization.schema'
import type { UserDocument } from '@/module/user/repository/user.schema'

import { Post } from './post'

import { Gender } from '../type/gender'
import { Precision } from '../type/precision'
import { Size } from '../type/size'
import { State } from '../type/state'

export type PetDocument = HydratedDocument<Pet>

export type PetView = MergeType<
  PetDocument,
  {
    breed: Pick<BreedDocument, 'id' | 'name'>
    post?: MergeType<Post, { location: Pick<LocationDocument, 'id' | 'city' | 'state'> }>
    user?: Pick<UserDocument, 'id' | 'name' | 'image' | 'contact'>
    organization?: Pick<OrganizationDocument, 'id' | 'name' | 'image' | 'contact'>
  }
>

@Schema({
  id: true,
  timestamps: { createdAt: 'create', updatedAt: 'update' },
  collection: 'Pet'
})
export class Pet {
  @Prop({ type: String, required: true })
  name!: string

  @Prop({ type: String, required: true })
  image!: string

  @Prop({ type: Date, required: true })
  age!: Date

  @Prop({ type: String, enum: Precision, required: true })
  precision!: Precision

  @Prop({ type: String, enum: Kind, required: true })
  kind!: Kind

  @Prop({ type: String, enum: Size, required: true })
  size!: Size

  @Prop({ type: String, enum: Gender, required: true })
  gender!: Gender

  @Prop({ type: SchemaTypes.ObjectId, ref: 'Breed', required: true })
  breed!: Types.ObjectId

  @Prop({ type: Post })
  post?: Post

  @Prop({ type: SchemaTypes.ObjectId, ref: 'User' })
  user?: Types.ObjectId

  @Prop({ type: SchemaTypes.ObjectId, ref: 'Organization' })
  organization?: Types.ObjectId

  @Prop({ type: String, enum: State, default: State.PRIVATE, required: true })
  state!: State
}

export const PetSchema = SchemaFactory.createForClass(Pet)

// image
PetSchema.index({ image: 1 })

PetSchema.index({ 'post.image': 1 }, { sparse: true })

// user
PetSchema.index({ user: 1, _id: 1 })

// organization
PetSchema.index({ organization: 1, _id: 1 })

PetSchema.index({ organization: 1, state: 1, create: 1, _id: 1 })

// state
PetSchema.index({ state: 1, create: 1, _id: 1 })

PetSchema.index({ 'state': 1, 'post.location': 1, 'create': 1, '_id': 1 })

PetSchema.plugin(lean)
