import { parsePhoneNumberFromString as parse, type CountryCode } from 'libphonenumber-js'
import { isString } from 'lodash-es'

export const REGION: CountryCode = 'BR'

export const format = (value: string): string => {
  if (isString(value)) {
    const result = parse(value, REGION)

    return result?.number ?? value
  }

  return value
}
