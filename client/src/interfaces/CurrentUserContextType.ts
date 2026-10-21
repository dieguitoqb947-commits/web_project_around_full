import type { UserData } from './UserData'
import type { CardData } from './CardData'

export interface CurrentUserContextType {
  currentUser: UserData | null
  handleUpdateProfile: (name: string, description: string) => Promise<void>
  handleUpdateAvatar: (avatarUrl: string) => Promise<void>
  handleAddCard: (cardData: CardData) => Promise<void>
}
