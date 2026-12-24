// TODO: need review
'use client'

import { useState, type FunctionComponent } from 'react'

import { Button, Dialog, DialogAction, DialogBody, DialogHead, Text } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'
import Cropper, { type Area, type Point } from 'react-easy-crop'

import { crop } from '@/helper/image'

type CropDialogProps = {
  source?: string
  round?: boolean
  square?: boolean
  onClose: () => void
  onCrop: (blob: Blob) => void
}

const ASPECT = 4 / 3

// avatars crop to a 1:1 square or circle
const ratio = 1

const scale = {
  min: 1,
  max: 4,
  step: 0.01
}

const origin: Point = { x: 0, y: 0 }

// an avatar never shows larger than a few hundred pixels
const AVATAR = 512

export const CropDialog: FunctionComponent<CropDialogProps> = ({
  source,
  round,
  square,
  onClose,
  onCrop
}: CropDialogProps) => {
  const t = useTranslations('CropDialog')

  // a person is round and an organization logo is square; both are avatars
  const avatar = round || square

  const [position, setPosition] = useState<Point>(origin)
  const [zoom, setZoom] = useState(scale.min)
  const [area, setArea] = useState<Area>()

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)

  const reset = () => {
    setPosition(origin)
    setZoom(scale.min)
    setArea(undefined)
    setBusy(false)
    setError(false)
  }

  const onCancel = () => {
    reset()
    onClose()
  }

  const onConfirm = async () => {
    if (!source || !area) {
      return
    }

    setBusy(true)
    setError(false)

    try {
      const blob = await crop(source, area, avatar ? AVATAR : undefined)

      reset()
      onCrop(blob)
    } catch {
      setBusy(false)
      setError(true)
    }
  }

  return (
    <Dialog
      open={Boolean(source)}
      onClose={() => !busy && onCancel()}>
      <DialogHead>{t('head')}</DialogHead>
      <DialogBody>
        <div class='relative aspect-square overflow-hidden rounded-lg bg-zinc-950'>
          {source && (
            <Cropper
              image={source}
              crop={position}
              zoom={zoom}
              aspect={avatar ? ratio : ASPECT}
              cropShape={round ? 'round' : 'rect'}
              minZoom={scale.min}
              maxZoom={scale.max}
              objectFit='contain'
              showGrid={false}
              onCropChange={setPosition}
              onZoomChange={setZoom}
              onCropComplete={(_, pixel) => setArea(pixel)}
            />
          )}
        </div>
        <input
          type='range'
          aria-label={t('zoom')}
          min={scale.min}
          max={scale.max}
          step={scale.step}
          value={zoom}
          class='mt-2 h-11 w-full cursor-pointer appearance-none bg-transparent focus-visible:outline-none [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-accent [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-text-primary/10 [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-text-primary/10 [&::-webkit-slider-thumb]:-mt-1.5 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent focus-visible:[&::-moz-range-thumb]:outline-2 focus-visible:[&::-moz-range-thumb]:outline-offset-2 focus-visible:[&::-moz-range-thumb]:outline-accent focus-visible:[&::-webkit-slider-thumb]:outline-2 focus-visible:[&::-webkit-slider-thumb]:outline-offset-2 focus-visible:[&::-webkit-slider-thumb]:outline-accent'
          onChange={(e) => setZoom(Number(e.target.value))}
        />
        <Text>{t('description')}</Text>
        {error && (
          <p
            role='alert'
            class='mt-3 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {t('error')}
          </p>
        )}
      </DialogBody>
      <DialogAction>
        <Button
          plain
          disabled={busy}
          onClick={onCancel}>
          {t('cancel')}
        </Button>
        <Button
          disabled={busy || !area}
          onClick={onConfirm}>
          {busy ? t('preparing') : t('confirm')}
        </Button>
      </DialogAction>
    </Dialog>
  )
}
