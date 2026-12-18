// TODO: need review
// cnpj: 14 digits, shown as 00.000.000/0000-00
export const DOCUMENT = 14

export const cnpj = (value: string) =>
  value.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')
