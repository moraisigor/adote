export const Precision = {
  DAY: 'day',
  MONTH: 'month',
  YEAR: 'year'
} as const

export type Precision = (typeof Precision)[keyof typeof Precision]
