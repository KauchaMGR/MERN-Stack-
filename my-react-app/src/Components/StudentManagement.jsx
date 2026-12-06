import React from 'react'
import { useState, useReducer } from 'react'
import{initialState,StudentReducer} from './StudentReducer'


// dispatch function implementattion
function StudentManagement() {
  const [state, dispatch] = useReducer(StudentReducer, initialState)


  const [name, setName] = useState("");

  function addStudent() {

    if (name.trim() === "") {
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name
    };

    dispatch({
      type: "ADD_STUDENT",
      payload: newStudent
    });

    setName("");
  }

  function deleteStudent(id) {

    dispatch({
      type: "DELETE_STUDENT",
      payload: id
    });

  }

  return (
    <div>
      <h2 className="text-3xl text-center font-bold text-green-500">Student Management</h2>
        <h3 className="text-2xl text-center font-bold text-blue-500">Student list </h3>
             <input
        type="text"
        value={name}
        placeholder="Enter student name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addStudent}>
        Add Student
      </button>

   

      {state.students.map((student) => (

        <div key={student.id}>

          <span>{student.name}</span>

          <button
            onClick={() => deleteStudent(student.id)}
          >
            Delete
          </button>

        </div>

      ))}
    </div>
  )
}

export default StudentManagement
