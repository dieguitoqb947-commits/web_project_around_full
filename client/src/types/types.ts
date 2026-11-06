
export type { CardData } from '../interfaces/CardData'
export type { CurrentUserContextType } from '../interfaces/CurrentUserContextType'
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


export type ApiResponse<T> = {
  success: boolean;
  data: T;
  error: { message: string } | null;
};
 
export interface Person {
  userId: string;
  email: string;
  name: string;
  about: string;
  avatar: string;
}

export type SigninData = {
  token: string;
  user: Person;
};

export type SignupData = Person;

export type AuthErrorBody = {
  error?: string | { message?: string } | null;
  message?: string;
};
