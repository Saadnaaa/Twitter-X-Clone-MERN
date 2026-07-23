import React from 'react'
import useAuth from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const PublicRoute = ({children}) => {
    const {authUser , loading} = useAuth()
    const naviagte = useNavigate()
    if(loading){
        return <div>Loading....</div>
    }
    if(authUser){
        return naviagte('/')
    }
  return children;
}

export default PublicRoute