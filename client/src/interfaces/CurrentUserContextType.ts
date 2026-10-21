import type { UserData } from './UserData'
import type { CardData } from './CardData'

export interface CurrentUserContextType {
  currentUser: UserData | null
  handleUpdateProfile: (name: string, description: string) => void
  handleUpdateAvatar: (avatarUrl: string) => void
  handleAddCard: (cardData: CardData) => void
}
