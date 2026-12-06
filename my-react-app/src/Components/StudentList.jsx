import React from 'react'
import useStudents from './useStudents'// here we are importing the custom hook useStudents from the useStudents.jsx file to fetch students data from an API

function StudentList() {
  const {students, loading, error} = useStudents();// the custom hook was called here and the returned values are destructured into students, loading, and error variables




  // and them just simply used the returned values to display the students data, loading state, and error state in the component's JSX.
  if (loading) {
    return <p>Loading students...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default StudentList
