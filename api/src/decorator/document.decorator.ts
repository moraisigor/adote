// TODO: need review
import { registerDecorator, type ValidationOptions } from 'class-validator'
import { isString } from 'lodash-es'

import { check } from '@/helper/document'

// a cnpj, numeric or alphanumeric, already cleaned of punctuation
export const IsDocument = (options?: ValidationOptions) => (object: object, property: string) => {
  registerDecorator({
    name: 'isDocument',
    target: object.constructor,
    propertyName: property,
    options: Object.assign({ message: 'the document is not valid' }, options),
    validator: {
      validate: (value: unknown) => isString(value) && check(value)
    }
  })
}
