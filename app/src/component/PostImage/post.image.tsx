// TODO: need review
'use client'

import { useRef, useState, type ChangeEvent, type FunctionComponent } from 'react'

import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent
} from '@dnd-kit/core'
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Button } from '@headlessui/react'
import { ArrowPathIcon, PencilIcon, PlusIcon, XMarkIcon } from '@heroicons/react/16/solid'
import { TouchTarget } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { CropDialog } from '@/component/CropDialog'

import { cn } from '@/helper/style'

export type PostImageItem = {
  readonly id: string
  readonly url: string
  readonly key?: string
  readonly error?: boolean
}

type PostImageProps = {
  items: PostImageItem[]
  cover?: PostImageItem
  max?: number
  invalid?: boolean
  onCover?: (blob: Blob) => void
  onCoverRetry?: () => void
  onAdd: (blob: Blob) => void
  onRemove: (id: string) => void
  onRetry: (id: string) => void
  onSort: (items: PostImageItem[]) => void
}

type TileProps = {
  item: PostImageItem
  index: number
  cover: boolean
  onRemove: (id: string) => void
  onRetry: (id: string) => void
}

type StateProps = {
  item: PostImageItem
  label: string
  onRetry: () => void
}

type CoverProps = {
  item: PostImageItem
  onReplace: () => void
  onRetry: () => void
}

// a mouse drag starts after 4px; a touch drag after a 200ms press that moves less than 6px
const drag = {
  distance: 4,
  delay: 200,
  tolerance: 6
}

const focus =
  'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent'

const styles = {
  retry: cn([
    // base
    'absolute inset-0 grid place-content-center gap-1 rounded-xl bg-black/50',
    // text
    'text-center text-xs/5 font-medium text-white',
    focus
  ]),
  action: cn([
    // base
    'absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full',
    // photo scrim
    'bg-black/60 text-white data-hover:bg-black/80',
    focus
  ]),
  empty: cn([
    // base
    'flex aspect-4/3 w-full flex-col items-center justify-center gap-0.5 rounded-xl',
    // fill
    'bg-secondary text-secondary ring-1 ring-border ring-inset',
    // hover
    'transition-colors duration-150 data-hover:bg-text-primary/5 data-hover:text-primary',
    focus
  ])
}

const position = (items: PostImageItem[], id: string | number) => items.findIndex((e) => e.id === id) + 1

const State: FunctionComponent<StateProps> = ({ item, label, onRetry }: StateProps) => {
  const t = useTranslations('PostImage')

  const { key, error } = item

  const upload = !key && !error

  return (
    <>
      {upload && (
        <span
          role='status'
          class='pointer-events-none absolute inset-0 grid place-items-center'>
          <span class='rounded-full bg-black/60 p-1.5'>
            <svg
              viewBox='0 0 24 24'
              fill='none'
              aria-hidden='true'
              class='size-5 text-white motion-safe:animate-spin'>
              <circle
                cx='12'
                cy='12'
                r='9'
                stroke='currentColor'
                strokeOpacity='0.3'
                strokeWidth='3'
              />
              <path
                d='M21 12a9 9 0 0 0-9-9'
                stroke='currentColor'
                strokeWidth='3'
                strokeLinecap='round'
              />
            </svg>
          </span>
          <span class='sr-only'>{t('uploading', { label })}</span>
        </span>
      )}
      {error && (
        <Button
          class={styles.retry}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onRetry}>
          <ArrowPathIcon class='mx-auto size-4 fill-white' />
          {t('retry')}
        </Button>
      )}
    </>
  )
}

const Tile: FunctionComponent<TileProps> = ({ item, index, cover, onRemove, onRetry }: TileProps) => {
  const t = useTranslations('PostImage')

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id
  })

  const { url, key, error } = item

  const upload = !key && !error

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      class='relative aspect-4/3 touch-manipulation rounded-xl data-dragging:z-10 data-dragging:shadow-lg'
      data-dragging={isDragging || undefined}>
      <div
        {...attributes}
        {...listeners}
        aria-label={t(index === 0 && !cover ? 'tile.cover' : 'tile.default', { index: index + 1 })}
        class='size-full cursor-grab overflow-hidden rounded-xl bg-secondary ring-1 ring-border ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:cursor-grabbing'>
        <img
          src={url}
          alt=''
          draggable={false}
          class='size-full object-cover select-none data-busy:opacity-50'
          data-busy={upload || error || undefined}
        />
      </div>
      {index === 0 && !cover && (
        <span class='pointer-events-none absolute top-1.5 left-1.5 rounded-md bg-black/60 px-1.5 text-xs/5 font-medium text-white'>
          {t('cover.badge')}
        </span>
      )}
      <State
        item={item}
        label={t('tile.name', { index: index + 1 })}
        onRetry={() => onRetry(item.id)}
      />
      <Button
        aria-label={t('tile.remove', { index: index + 1 })}
        class={styles.action}
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={() => onRemove(item.id)}>
        <TouchTarget>
          <XMarkIcon class='size-4 fill-white' />
        </TouchTarget>
      </Button>
    </li>
  )
}

// the pet photo leads every post: it can be swapped, never moved or removed
const Cover: FunctionComponent<CoverProps> = ({ item, onReplace, onRetry }: CoverProps) => {
  const t = useTranslations('PostImage')

  const { url, key, error } = item

  return (
    <li class='relative aspect-4/3 rounded-xl'>
      <div class='size-full overflow-hidden rounded-xl bg-secondary ring-1 ring-border ring-inset'>
        <img
          src={url}
          alt={t('cover.alt')}
          class='size-full object-cover data-busy:opacity-50'
          data-busy={(!key && !error) || error || undefined}
        />
      </div>
      <span class='pointer-events-none absolute top-1.5 left-1.5 rounded-md bg-black/60 px-1.5 text-xs/5 font-medium text-white'>
        {t('cover.badge')}
      </span>
      <State
        item={item}
        label={t('cover.name')}
        onRetry={onRetry}
      />
      <Button
        aria-label={t('cover.replace')}
        class={styles.action}
        onClick={onReplace}>
        <TouchTarget>
          <PencilIcon class='size-3.5 fill-white' />
        </TouchTarget>
      </Button>
    </li>
  )
}

export const PostImage: FunctionComponent<PostImageProps> = ({
  items,
  cover,
  max = 5,
  invalid,
  onCover,
  onCoverRetry,
  onAdd,
  onRemove,
  onRetry,
  onSort
}: PostImageProps) => {
  const t = useTranslations('PostImage')

  const input = useRef<HTMLInputElement>(null)

  const [source, setSource] = useState<string>()

  // which slot the picked photo goes to
  const target = useRef<'cover' | 'add'>('add')

  const offset = cover ? 1 : 0

  const pick = (to: 'cover' | 'add') => {
    target.current = to

    input.current?.click()
  }

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: drag.distance } }),
    useSensor(TouchSensor, { activationConstraint: { delay: drag.delay, tolerance: drag.tolerance } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const announcements: Announcements = {
    onDragStart: ({ active }) => t('drag.start', { position: position(items, active.id) + offset }),
    onDragOver: ({ over }) =>
      over ? t('drag.over', { position: position(items, over.id) + offset }) : undefined,
    onDragEnd: ({ over }) =>
      over ? t('drag.end', { position: position(items, over.id) + offset }) : undefined,
    onDragCancel: () => t('drag.cancel')
  }

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) {
      return
    }

    onSort(arrayMove(items, position(items, active.id) - 1, position(items, over.id) - 1))
  }

  const onPick = (event: ChangeEvent<HTMLInputElement>) => {
    const [file] = event.target.files ?? []

    event.target.value = ''

    if (file) {
      setSource(URL.createObjectURL(file))
    }
  }

  const onClose = () => {
    if (source) {
      URL.revokeObjectURL(source)
    }

    setSource(undefined)
  }

  const empty = Math.max(max - items.length, 0)

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        accessibility={{
          announcements,
          screenReaderInstructions: {
            draggable: t('drag.instructions')
          }
        }}
        onDragEnd={onDragEnd}>
        <SortableContext
          items={items.map((e) => e.id)}
          strategy={rectSortingStrategy}>
          <ul
            data-invalid={invalid || undefined}
            class={cn([
              // base
              'grid gap-2 rounded-xl sm:gap-3',
              max + offset === 1 ? 'w-1/2 grid-cols-1 sm:w-1/3' : 'grid-cols-3 sm:grid-cols-5',
              // invalid
              'data-invalid:outline-1 data-invalid:outline-offset-4 data-invalid:outline-red-500 dark:data-invalid:outline-red-600'
            ])}>
            {cover && (
              <Cover
                item={cover}
                onReplace={() => pick('cover')}
                onRetry={() => onCoverRetry?.()}
              />
            )}
            {items.map((e, i) => (
              <Tile
                key={e.id}
                item={e}
                index={i + offset}
                cover={Boolean(cover)}
                onRemove={onRemove}
                onRetry={onRetry}
              />
            ))}
            {Array.from({ length: empty }, (_, i) => (
              <li key={`empty-${i}`}>
                <Button
                  aria-label={items.length + i === 0 && !cover ? t('add.cover') : t('add.photo')}
                  class={styles.empty}
                  onClick={() => pick('add')}>
                  <PlusIcon class='size-5 fill-current' />
                  {items.length + i === 0 && !cover && (
                    <span class='text-xs/5 font-medium'>{t('cover.badge')}</span>
                  )}
                </Button>
              </li>
            ))}
          </ul>
        </SortableContext>
      </DndContext>
      <input
        ref={input}
        type='file'
        accept='image/*'
        tabIndex={-1}
        aria-hidden='true'
        class='sr-only'
        onChange={onPick}
      />
      <CropDialog
        source={source}
        onClose={onClose}
        onCrop={(blob) => {
          if (target.current === 'cover') {
            onCover?.(blob)
          } else {
            onAdd(blob)
          }

          onClose()
        }}
      />
    </>
  )
}
