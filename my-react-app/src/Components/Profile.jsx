import React, { useContext } from 'react'
import { UserContext } from './UserContext'

function Profile() {
  const { user } = useContext(UserContext)

  return (
    <div>
        <h1 className="text-3xl text-center font-bold text-green-500">Profile Component</h1>
      <h2>Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  )
}

export default Profile
