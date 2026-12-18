// TODO: need review
import { useTranslations } from 'next-intl'

import type { Gender } from '@/type/gender'
import type { Kind } from '@/type/kind'
import type { Pet } from '@/type/pet'
import { Precision } from '@/type/precision'
import type { Size } from '@/type/size'

// whole months from birth to now; birth is a calendar day sent as utc midnight
const month = (birth: string, now: Date = new Date()) => {
  const date = new Date(birth)

  const count =
    (now.getFullYear() - date.getUTCFullYear()) * 12 +
    now.getMonth() -
    date.getUTCMonth() -
    (now.getDate() < date.getUTCDate() ? 1 : 0)

  return Math.max(count, 0)
}

// labels for the pet enums, in the current locale
export const usePetLabel = () => {
  const t = useTranslations('pet')

  const kind = (value: Kind) => t(`kind.${value}`)
  const size = (value: Size) => t(`size.${value}`)
  const gender = (value: Gender) => t(`gender.${value}`)

  // "2 anos e 3 meses"; an estimated birth rounds to years and reads "cerca de 2 anos"
  const age = ({ birth, precision }: Pick<Pet, 'birth' | 'precision'>) => {
    const count = month(birth)

    const year = Math.floor(count / 12)
    const rest = count % 12

    if (precision === Precision.YEAR) {
      return t('age.about', {
        age: year ? t('age.year', { count: year }) : t('age.month', { count: Math.max(rest, 1) })
      })
    }

    if (!count) {
      return t('age.newborn')
    }

    if (!year) {
      return t('age.month', { count: rest })
    }

    if (!rest) {
      return t('age.year', { count: year })
    }

    return t('age.both', { year: t('age.year', { count: year }), month: t('age.month', { count: rest }) })
  }

  const summary = (pet: Pet) =>
    [kind(pet.kind), pet.breed.name, size(pet.size), gender(pet.gender), age(pet)].join(' · ')

  return { kind, size, gender, age, summary }
}
