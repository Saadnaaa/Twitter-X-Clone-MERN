import { createContext, useEffect, useState } from "react";
import { api } from "../services/api.js";

// CREATE THE AUTH CONTEXT
export const AuthContext = createContext()

// CREATE THE AUTH PROVIDER
export const AuthContextProvider = ({children}) =>{
    const [authUser , setAuthUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const checkAuth = async ()=>{
        try {
            const response = await api.get('/auth/me')
        setAuthUser(response.data)
        } catch (error) {
            setAuthUser(null)
        } finally {
            setLoading(false)
        }
        
    }

    const logout = async ()=>{
        try {
            await api.post('/auth/logout')
            setAuthUser(null)
        } catch (error) {
            console.log("Logout error:",error.response?.data?.message)
        }
    }

    useEffect(()=>{
        checkAuth()
    } , []);

    return(
        <AuthContext.Provider value = {{authUser , loading , setAuthUser , checkAuth , logout}}>
            {children}
        </AuthContext.Provider>
    )
        
    
}