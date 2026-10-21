import { createContext, useContext, useState } from "react";    
import type { ReactNode } from "react" 
import type { AuthUser } from "../utils/Auth"
import { useEffect } from "react";
import { getCurrentUser } from "../utils/Auth";

type AuthContextValue = {
    currentUser: AuthUser | null,
    isAuthenticated: boolean,
    isLoading: boolean,
    login: (token: string, user: AuthUser) => void,
    logout: () => void 
}

const AuthContext  =  createContext<AuthContextValue>({
    currentUser: null,
    isLoading: false,
    isAuthenticated: false,
    login: () => {},
    logout: () => {},
})

export function AuthProvider({ children }: { children: ReactNode}) {
    const [currentUser, setCurrentUser] =  useState<AuthUser | null >(null)
    const [isAuthenticated, setIsAuthtenticated] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem("auth-token")
        if (!token) {
            setIsLoading(false)
            return
        }

        getCurrentUser(token).then((user) => {
            setCurrentUser(user)
            setIsAuthtenticated(true)
        })
        .catch(() =>{
            localStorage.removeItem("auth-token")
        })
        .finally(() => {
            setIsLoading(false)
        })   
    }, [])

    function login(token: string, user: AuthUser) {
        localStorage.setItem("auth-token", token)
        setCurrentUser(user)
        setIsAuthtenticated(true)

    }

    function logout() {
        localStorage.removeItem("auth-token")
        setIsAuthtenticated(false)
        setCurrentUser(null)

    }
    return (
        <AuthContext.Provider value={{ isLoading, currentUser, isAuthenticated, login, logout}}>

            {children}

        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}