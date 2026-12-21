import { Prop, Schema } from '@nestjs/mongoose'

import { SchemaTypes, type Types } from 'mongoose'

@Schema({ _id: false })
export class Post {
  @Prop({ type: [String], default: [] })
  image!: string[]

  @Prop({ type: SchemaTypes.ObjectId, ref: 'Location', required: true })
  location!: Types.ObjectId
}
