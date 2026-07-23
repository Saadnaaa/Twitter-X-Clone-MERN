import React from 'react'
import useAuth from '../../hooks/useAuth'

const HomePage = () => {
    const {authUser , logout} = useAuth();

  return (
    <div>
        <h1>Welcome {authUser?.fullname}</h1>
        <p>{authUser?.email}</p>
        <button className='bg-blue-500 text-white px-4 py-2 rounded-lg' onClick={logout}>Logout</button>
    </div>
  )
}

export default HomePage