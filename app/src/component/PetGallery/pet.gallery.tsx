// TODO: need review
'use client'

import { useRef, useState, type FunctionComponent } from 'react'

import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid'
import { useTranslations } from 'next-intl'

type PetGalleryProps = {
  name: string
  image: string[]
}

const behavior = (): ScrollBehavior =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

// one photo per slide; scroll snapping does the swiping, so touch, trackpad and arrow keys work natively
export const PetGallery: FunctionComponent<PetGalleryProps> = ({ name, image }: PetGalleryProps) => {
  const t = useTranslations('PetGallery')

  const track = useRef<HTMLDivElement>(null)

  const [index, setIndex] = useState(0)

  const many = image.length > 1

  const onScroll = () => {
    const element = track.current

    if (element) {
      setIndex(Math.round(element.scrollLeft / element.clientWidth))
    }
  }

  const go = (value: number) => {
    const element = track.current

    if (element) {
      element.scrollTo({ left: value * element.clientWidth, behavior: behavior() })
    }
  }

  const arrow =
    'absolute top-1/2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors duration-150 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex'

  return (
    <section
      aria-label={t('label', { name })}
      aria-roledescription={t('roleDescription')}>
      <div class='relative'>
        <div
          ref={track}
          tabIndex={many ? 0 : undefined}
          aria-label={many ? t('hint') : undefined}
          onScroll={onScroll}
          class='flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-xl bg-secondary [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden'>
          {image.map((src, i) => (
            <div
              key={i}
              role='group'
              aria-roledescription={t('slide.roleDescription')}
              aria-label={t('slide.label', { index: i + 1, total: image.length })}
              class='aspect-4/3 w-full shrink-0 snap-center snap-always'>
              <img
                src={src}
                alt={many ? t('alt', { name, index: i + 1, total: image.length }) : name}
                loading={i === 0 ? 'eager' : 'lazy'}
                draggable={false}
                class='size-full object-cover'
              />
            </div>
          ))}
        </div>
        <span class='pointer-events-none absolute inset-0 rounded-xl ring-1 ring-text-primary/5 ring-inset dark:ring-text-primary/10' />
        {many && (
          <>
            <div
              aria-hidden='true'
              class='pointer-events-none absolute inset-x-0 bottom-3 flex justify-center sm:hidden'>
              <span class='flex gap-1.5 rounded-full bg-black/60 px-2 py-1.5'>
                {image.map((_, i) => (
                  <span
                    key={i}
                    class={`size-1.5 rounded-full transition-colors duration-150 ${i === index ? 'bg-white' : 'bg-white/45'}`}
                  />
                ))}
              </span>
            </div>
            {index > 0 && (
              <button
                type='button'
                aria-label={t('previous')}
                onClick={() => go(index - 1)}
                class={`${arrow} left-3`}>
                <ChevronLeftIcon class='size-5' />
              </button>
            )}
            {index < image.length - 1 && (
              <button
                type='button'
                aria-label={t('next')}
                onClick={() => go(index + 1)}
                class={`${arrow} right-3`}>
                <ChevronRightIcon class='size-5' />
              </button>
            )}
          </>
        )}
      </div>
      {many && (
        <ul class='mt-3 hidden grid-cols-5 gap-3 sm:grid'>
          {image.map((src, i) => (
            <li key={i}>
              <button
                type='button'
                aria-label={t('view', { index: i + 1 })}
                aria-current={i === index || undefined}
                onClick={() => go(i)}
                class={`relative block aspect-4/3 w-full overflow-hidden rounded-lg bg-secondary transition duration-150 after:absolute after:inset-0 after:rounded-lg after:ring-1 after:ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${i === index ? 'after:ring-text-primary' : 'opacity-70 after:ring-text-primary/5 hover:opacity-100 dark:after:ring-text-primary/10'}`}>
                <img
                  src={src}
                  alt=''
                  loading='lazy'
                  draggable={false}
                  class='size-full object-cover'
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
