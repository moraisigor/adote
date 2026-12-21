export const Age = {
  PUPPY: 'puppy',
  ADULT: 'adult',
  SENIOR: 'senior'
} as const

export type Age = (typeof Age)[keyof typeof Age]
