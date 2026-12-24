// TODO: need review
import { twMerge as merge, type ClassNameValue } from 'tailwind-merge'

export const cn = (...value: ClassNameValue[]) => merge(value)
