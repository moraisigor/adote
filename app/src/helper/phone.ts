// TODO: need review
// brazilian mobile: 2-digit area code + 9 digits
export const DIGITS = 11

export const digits = (value: string) => value.replace(/\D/g, '')

export const international = (value: string) => `+55${digits(value)}`

export const national = (value: string) => {
  const number = digits(value)

  return `(${number.slice(0, 2)}) ${number.slice(2, 7)}-${number.slice(7)}`
}
