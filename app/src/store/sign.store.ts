import { create } from 'zustand'

type SignStore = {
  readonly next?: string
  readonly phone?: string
  setNext: (next?: string) => void
  setPhone: (phone?: string) => void
}

export const useSignStore = create<SignStore>()((set) => ({
  setNext: (next?: string) => set({ next }),
  setPhone: (phone?: string) => set({ phone })
}))
