import { createContext } from "react"
import type { Person } from "../types/types"

export type AuthContextValue = {
    currentUser: Person | null,
    isAuthenticated: boolean,
    isLoading: boolean,
    login: (token: string, user: Person) => void,
    setCurrentUser: (user: Person | null) => void,
    logout: () => void,
    finishLoading: () => void,
}

export const AuthContext = createContext<AuthContextValue>({
    currentUser: null,
    isLoading: false,
    isAuthenticated: false,
    login: () => {},
    setCurrentUser: () => {},
    logout: () => {},
    finishLoading: () => {},
})
