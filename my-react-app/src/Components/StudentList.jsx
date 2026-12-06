import React from 'react'
import useStudents from './useStudents'

function StudentList() {
  const {students, loading, error} = useStudents();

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
