// TODO: need review
// cnpj: 12 base characters (0-9, or A-Z since the alphanumeric cnpj of july 2026) and 2 check digits
export const DOCUMENT = 14

const PATTERN = /^[0-9A-Z]{12}[0-9]{2}$/

const WEIGHT = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]

// each character counts as its ascii code minus 48, so digits keep their value and A is 17
const digit = (base: string) => {
  const weight = WEIGHT.slice(WEIGHT.length - base.length)

  const sum = [...base].reduce((total, e, i) => total + (e.charCodeAt(0) - 48) * weight[i], 0)

  const rest = sum % 11

  return rest < 2 ? 0 : 11 - rest
}

// "12.abc.345/01de-35" -> "12ABC34501DE35"
export const clean = (value: string) => value.replace(/[^0-9a-z]/gi, '').toUpperCase()

export const check = (value: string) => {
  if (!PATTERN.test(value) || /^(.)\1{13}$/.test(value)) {
    return false
  }

  const base = value.slice(0, 12)

  const first = digit(base)
  const second = digit(`${base}${first}`)

  return value.endsWith(`${first}${second}`)
}

// "12ABC34501DE35" -> "12.ABC.345/01DE-35"
export const cnpj = (value: string) =>
  value.replace(/^(\w{2})(\w{3})(\w{3})(\w{4})(\d{2})$/, '$1.$2.$3/$4-$5')
