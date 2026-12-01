// TODO: need review
'use client'

import { useEffect, useState, type FormEvent, type FunctionComponent } from 'react'

import {
  Button,
  FormElement,
  FormError,
  FormLabel,
  FormLegend,
  FormSet,
  Head,
  Text
} from '@hollowsoft/estopinha'
import { useRouter } from 'next/navigation'

import { CitySelect } from '@/component/CitySelect'
import { PostImage, useUpload } from '@/component/PostImage'

import { ImageKind } from '@/type/image'
import type { Location } from '@/type/location'
import type { Pet } from '@/type/pet'
import { State } from '@/type/state'

import { useSavePetImage, useSavePetState } from '@/http/pet'
import { useSavePost } from '@/http/post'
import { useGetCurrentUser, useListOrganizationUser } from '@/http/user'

import { useOrganizationStore } from '@/store/organization.store'

import { key } from '@/helper/image'

type PostFormProps = {
  pet: Pet
}

// the post lives on the pet: saving creates it the first time and replaces it after
export const PostForm: FunctionComponent<PostFormProps> = ({ pet }: PostFormProps) => {
  const { post } = pet

  const publish = pet.state === State.PUBLIC

  const router = useRouter()

  const { data: user } = useGetCurrentUser()

  // the pet photo is the cover; the post adds up to 4 more
  const cover = useUpload(ImageKind.PET, [pet.image])
  const photo = useUpload(ImageKind.POST, post?.image)

  const [location, setLocation] = useState<Location[]>(post ? [post.location] : [])

  const [submit, setSubmit] = useState(false)

  const { mutateAsync: image, isPending: isImagePending, isError: isImageError } = useSavePetImage()
  const { mutateAsync: save, isPending: isSavePending, isError: isSaveError } = useSavePost()
  const { mutateAsync: state, isPending: isStatePending, isError: isStateError } = useSavePetState()

  const pending = isImagePending || isSavePending || isStatePending

  const { data: list } = useListOrganizationUser()

  const { current: organization } = useOrganizationStore()

  // a new post starts in the poster's city: the organization's when acting as one, else the user's own
  const city = list?.find((e) => e.id === organization)?.location ?? user?.location

  useEffect(() => {
    if (!post && city) {
      setLocation((value) => (value.length ? value : [city]))
    }
  }, [post, city])

  const [current] = cover.items

  const uploading = cover.uploading || photo.uploading

  const failed = cover.failed || photo.failed

  const error = {
    location: location.length !== 1
  }

  // a draft saves the post only; publishing saves it first, since a pet needs its post to go live
  const send = async (live: boolean) => {
    setSubmit(true)

    if (error.location || uploading || failed) {
      return
    }

    const [{ id: city }] = location

    try {
      if (current.key && current.key !== key(pet.image)) {
        await image({ id: pet.id, image: current.key })
      }

      await save({ id: pet.id, post: { image: photo.items.map((e) => e.key!), location: city } })

      if (live && !publish) {
        await state({ id: pet.id, pet: { state: State.PUBLIC } })
      }

      router.push(`/app/pet/detail?id=${pet.id}`)
    } catch {
      // the mutation state shows the error below the actions
    }
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    send(true)
  }

  return (
    <form
      noValidate
      class='max-w-xl'
      onSubmit={onSubmit}>
      <div class='border-b border-border pb-6'>
        <Head>{post ? `Post de ${pet.name}` : `Publicar ${pet.name}`}</Head>
        <Text class='mt-1'>A capa é a foto do pet. Adicione até 4 fotos e arraste para mudar a ordem.</Text>
      </div>
      <FormSet class='mt-8'>
        <FormLegend>Fotos</FormLegend>
        <div class='mt-3'>
          <PostImage
            items={photo.items}
            cover={current}
            max={4}
            invalid={submit && failed}
            onCover={(file) => cover.add(file, true)}
            onCoverRetry={() => current && cover.retry(current.id)}
            onAdd={photo.add}
            onRemove={photo.remove}
            onRetry={photo.retry}
            onSort={photo.sort}
          />
        </div>
        {/* FormError only works inside a FormElement, and this group is a fieldset */}
        {submit && failed && (
          <p
            role='alert'
            class='mt-3 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            Uma foto não foi enviada. Toque nela para tentar de novo ou remova.
          </p>
        )}
      </FormSet>
      <FormElement class='mt-8'>
        <FormLabel>Cidade</FormLabel>
        <CitySelect
          max={1}
          title='Cidade'
          value={location}
          invalid={submit && error.location}
          onChange={setLocation}
        />
        {submit && error.location && <FormError>Escolha a cidade onde o pet está.</FormError>}
      </FormElement>
      <div class='mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row-reverse sm:items-center'>
        <Button
          type='submit'
          disabled={pending || uploading}>
          {pending ? 'Salvando…' : uploading ? 'Enviando fotos…' : publish ? 'Salvar' : 'Publicar'}
        </Button>
        {!publish && (
          <Button
            out
            disabled={pending || uploading}
            onClick={() => send(false)}>
            Salvar rascunho
          </Button>
        )}
        {(isImageError || isSaveError || isStateError) && (
          <p
            role='alert'
            class='text-base/6 text-red-600 sm:mr-auto sm:text-sm/6 dark:text-red-500'>
            {isStateError
              ? 'O post foi salvo, mas não foi publicado. Tente de novo.'
              : 'Não foi possível salvar o post. Tente de novo.'}
          </p>
        )}
      </div>
    </form>
  )
}
