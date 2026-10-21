
export type { CardData } from '../interfaces/CardData'
export type { CurrentUserContextType } from '../interfaces/CurrentUserContextType'
export type { UserData } from '../interfaces/UserData'
export type { PopupConfig, PopupProps } from '../interfaces/ModalData'


export interface ApiOptions {
    baseUrl: string;
    headers: {
        [key: string]: string
    }
}

export interface UserFormData {
    name: string
    about: string
}




export interface RemoveCardProps {
    onConfirm: () => void;
    onCancel: () => void;
}


