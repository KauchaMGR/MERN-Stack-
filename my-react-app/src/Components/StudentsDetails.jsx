import React from 'react'
import { useParams } from 'react-router-dom'

function StudentsDetails() {
    const {id, name}=useParams()
    console.log(id, name)

  return (
    <div>
      <h2>Student Details</h2>
      <p>Student ID: {id}</p>
      <p>Student Name: {name}</p>
    </div>
  )
}

export default StudentsDetails
