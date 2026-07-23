import React from 'react'
import useAuth from '../../hooks/useAuth.jsx'
import { useNavigate } from 'react-router-dom';

const ProtectRoute = ({children}) => {
    const {authUser , loading} = useAuth();
    const navigate = useNavigate()

    if(loading){
        return <div className="flex items-center justify-center h-screen">
            <div className="w-12 h-12 animate-spin rounded-full border-b-2 border-twitter"></div>
        </div>
    }

    if(!authUser){
        return navigate('/login')
    }

    return children;
}

export default ProtectRoute