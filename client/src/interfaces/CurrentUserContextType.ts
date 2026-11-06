import type { Person } from '../types/types'
import type { CardData } from './CardData'

export interface CurrentUserContextType {
  currentUser: Person | null
  handleUpdateProfile: (name: string, description: string) => Promise<void>
  handleUpdateAvatar: (avatarUrl: string) => Promise<void>
  handleAddCard: (cardData: CardData) => Promise<void>
}
