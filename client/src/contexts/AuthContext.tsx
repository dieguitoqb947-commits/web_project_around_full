import { createContext, useCallback, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { AuthUser } from "../types/types";

type AuthContextValue = {
    currentUser: AuthUser | null,
    isAuthenticated: boolean,
    isLoading: boolean,
    login: (token: string, user: AuthUser) => void,
    logout: () => void,
    finishLoading: () => void,
}

const AuthContext  =  createContext<AuthContextValue>({
    currentUser: null,
    isLoading: false,
    isAuthenticated: false,
    login: () => {},
    logout: () => {},
    finishLoading: () => {},
})

export function AuthProvider({ children }: { children: ReactNode}) {
    const [currentUser, setCurrentUser] = useState<AuthUser | null>(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const login = useCallback((token: string, user: AuthUser) => {
        localStorage.setItem("auth-token", token)
        setCurrentUser(user)
        setIsAuthenticated(true)
    }, [])

    const logout = useCallback(() => {
        localStorage.removeItem("auth-token")
        setIsAuthenticated(false)
        setCurrentUser(null)
    }, [])

    const finishLoading = useCallback(() => setIsLoading(false), [])

    return (
        <AuthContext.Provider value={{ isLoading, currentUser, isAuthenticated, login, logout, finishLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}
