import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import type { Person } from "../types/types";
import { AuthContext } from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode}) {
    const [currentUser, setCurrentUser] = useState<Person | null>(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const login = useCallback((token: string, user: Person) => {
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
        <AuthContext.Provider value={{ isLoading, currentUser, isAuthenticated, login, setCurrentUser, logout, finishLoading }}>
            {children}
        </AuthContext.Provider>
    )
}
