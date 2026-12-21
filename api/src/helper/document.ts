// TODO: need review
import { isString } from 'lodash-es'

// cnpj: 12 base characters (0-9, or A-Z since the alphanumeric cnpj of july 2026) and 2 check digits
const PATTERN = /^[0-9A-Z]{12}[0-9]{2}$/

const WEIGHT = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]

// each character counts as its ascii code minus 48, so digits keep their value and A is 17
const digit = (base: string) => {
  const weight = WEIGHT.slice(WEIGHT.length - base.length)

  const sum = [...base].reduce((total, e, i) => total + (e.charCodeAt(0) - 48) * weight[i], 0)

  const rest = sum % 11

  return rest < 2 ? 0 : 11 - rest
}

// "12.ABC.345/01DE-35" -> "12ABC34501DE35"
export const clean = (value: unknown): unknown => {
  if (isString(value)) {
    return value.replace(/[^0-9a-z]/gi, '').toUpperCase()
  }

  return value
}

export const check = (value: string): boolean => {
  if (!PATTERN.test(value) || /^(.)\1{13}$/.test(value)) {
    return false
  }

  const base = value.slice(0, 12)

  const first = digit(base)
  const second = digit(`${base}${first}`)

  return value.endsWith(`${first}${second}`)
}
