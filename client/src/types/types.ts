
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


export type ApiResponse<T> = {
  success: boolean;
  data: T;
  error: { message: string } | null;
};
 
export type SigninData = {
  token: string;
  user: {
    userId: string;
    email: string;
    name: string;
    about: string;
    avatar: string;
  };
};

export type SignupData = {
  userId: string;
  email: string;
  name: string;
  about: string;
  avatar: string;
};


export interface AuthUser {
  userId: string;
  email: string;
}

export type AuthErrorBody = {
  error?: string | { message?: string } | null;
  message?: string;
};
