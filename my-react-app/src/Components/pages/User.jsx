import React from 'react'
import {useState,useEffect} from "react";  
import axios from 'axios'//usimg the axios library

function User() {
    const [users, setUsers] = useState([]);
    useEffect(()=>{
        //With the fetch API, you can make a GET request to the endpoint and retrieve the data. Here's an example of how you can fetch the users from the API and update the state with the retrieved data: 
    //  fetch('https://jsonplaceholder.typicode.com/users')
    //   .then(response => response.json())
    //   .then(data => {
    //     setUsers(data)
    axios.get('https://jsonplaceholder.typicode.com/users')
  .then(response => {
    console.log(response.data) // Log the response data to the console
    setUsers(response.data) // Update the state with the retrieved data
  })
    },[])
    async function addStudents() {
 
     const student = {
    name: "Ram",
    email: "ram@gmail.com",
    course: "Computer Engineering"
  }
   const response = await fetch( 'https://jsonplaceholder.typicode.com/posts',
    {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
    }

   )
   const data = await response.json();// here post method only sends the newly added  student instead of the whole list of students. So we need to update the state with the newly added student.
   console.log(data)


    }



  return (
    <div>
        <button onClick={addStudents}>Add Student </button>
      <h1>Users List</h1>

      {users.map(user => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  )
}

export default User
