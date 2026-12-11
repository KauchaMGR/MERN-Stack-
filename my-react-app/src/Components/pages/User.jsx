import { useEffect, useState } from 'react'
import axios from 'axios'

function User() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    axios.get('https://jsonplaceholder.typicode.com/users', {
      signal: controller.signal
    })
      .then(response => setUsers(response.data))
      .catch(error => {
        if (!axios.isCancel(error)) {
          setError('Unable to load users.')
        }
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [])

  async function addStudents() {
    const student = {
      name: 'Ram',
      email: 'ram@gmail.com',
      course: 'Computer Engineering'
    }

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
      })

      if (!response.ok) {
        throw new Error('Unable to add student')
      }

      const data = await response.json()
      setUsers(previousUsers => [
        ...previousUsers,
        { id: data.id, name: data.name, email: data.email }
      ])
      setError('')
    } catch {
      setError('Unable to add the student.')
    }
  }

  async function updateStudent() {
    const upStudent = {
      id: 1,
      title: 'Ram Updated',
      body: 'Updated student information',
      userId: 1
    }

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(upStudent)
      })

      if (!response.ok) {
        throw new Error('Unable to update student')
      }

      await response.json()
      setUsers(previousUsers =>
        previousUsers.map(user =>
          user.id === 1
            ? { ...user, name: upStudent.title, email: 'ram.updated@gmail.com' }
            : user
        )
      )
      setError('')
    } catch {
      setError('Unable to update the student.')
    }
  }
  async function deleteStudent() {

  const response = await fetch(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      method: 'DELETE'
    }
  )
  //


// axios is easy to use just add the url and the data to be sent 
//const response = await axios.delete(
//     'https://jsonplaceholder.typicode.com/posts/1'
//   )

//   console.log(response.status)


  console.log(response.status)
}

  return (
    <div>
      <button className="btn btn-primary" onClick={addStudents}>Add Student</button>
      <button onClick={updateStudent}>Update Student</button>
      <button onClick={deleteStudent}>Delete</button>
      <h1>Users List</h1>

      {loading && <p>Loading users...</p>}
      {error && <p role="alert">{error}</p>}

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
