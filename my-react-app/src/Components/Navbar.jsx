import React from 'react'
import { useContext } from 'react'
import {UserContext} from './UserContext'

function Navbar() {
  const { user, setUser } = useContext(UserContext)
   function changeUser(){

        setUser({
            name:'Kaucha',
            email:'KauhcaDipeen@gmail.com'
        })
    }

  return (

   
    <div>
        <h1 className="text-3xl text-center font-bold text-blue-500">Navbar Component</h1>
      <h1>Welcome, {user.name}!</h1>
      <p>Email: {user.email}</p>
      <button className="mb-2 cursor-pointer rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"onClick={changeUser}>
        change user
      </button>
    </div>
  )
}

export default Navbar
