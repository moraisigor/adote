import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'

import { SchemaTypes, type HydratedDocument, type MergeType, type Types } from 'mongoose'
import lean from 'mongoose-lean-virtuals'

import { Contact } from '@/module/contact/contact.schema'
import type { LocationDocument } from '@/module/location/repository/location.schema'
import type { UserDocument } from '@/module/user/repository/user.schema'

import { Member } from './member'

import { OrganizationState } from '../type/organization.state'

export type OrganizationDocument = HydratedDocument<Organization>

export type OrganizationView = MergeType<
  OrganizationDocument,
  {
    create: Date
    location?: Pick<LocationDocument, 'id' | 'city' | 'state'>
  }
>

export type ReviewOrganizationView = MergeType<
  OrganizationView,
  {
    member: { user: UserDocument; role: Member['role'] }[]
  }
>

@Schema({
  id: true,
  timestamps: { createdAt: 'create', updatedAt: 'update' },
  collection: 'Organization'
})
export class Organization {
  @Prop({ type: String, required: true })
  key!: string

  @Prop({ type: String, required: true })
  name!: string

  @Prop({ type: String })
  image?: string

  @Prop({ type: String, required: true })
  document!: string

  @Prop({ type: Contact })
  contact?: Contact

  @Prop({ type: [Member], required: true })
  member!: Member[]

  @Prop({ type: SchemaTypes.ObjectId, ref: 'Location' })
  location?: Types.ObjectId

  @Prop({ type: String, enum: OrganizationState, default: OrganizationState.REVIEW, required: true })
  state!: OrganizationState
}

export const OrganizationSchema = SchemaFactory.createForClass(Organization)

OrganizationSchema.index({ key: 1 }, { unique: true })

OrganizationSchema.index({ name: 1 }, { unique: true, collation: { locale: 'pt', strength: 2 } })

OrganizationSchema.index({ image: 1 }, { sparse: true })

OrganizationSchema.index({ document: 1 }, { unique: true })

OrganizationSchema.index({ 'member.user': 1, '_id': 1 })

OrganizationSchema.index({ state: 1, create: 1, _id: 1 })

OrganizationSchema.plugin(lean)
