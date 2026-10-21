export type PopupConfig = {
  title?: string
  children: React.ReactNode
}

export type PopupProps = {
  title?: string
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
}
