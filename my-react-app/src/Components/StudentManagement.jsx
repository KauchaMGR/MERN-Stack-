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
    <main className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
      <h2 className="text-center text-3xl font-bold text-slate-900">Student Management</h2>
      <p className="mt-2 text-center text-sm text-slate-500">
        Add students to your list or remove them when needed.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={name}
          placeholder="Enter student name"
          aria-label="Student name"
          onChange={(e) => setName(e.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="button"
          onClick={addStudent}
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Add Student
        </button>
      </div>

      <h3 className="mt-8 border-b border-slate-200 pb-3 text-lg font-semibold text-slate-800">
        Student list <span className="text-sm font-normal text-slate-500">({state.students.length})</span>
      </h3>

      {state.students.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">No students added yet.</p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100">
          {state.students.map((student) => (
            <li
              key={student.id}
              className="flex items-center justify-between gap-4 py-3"
            >
              <span className="break-all font-medium text-slate-700">{student.name}</span>
              <button
                type="button"
                onClick={() => deleteStudent(student.id)}
                className="shrink-0 rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:border-red-300 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1"
                aria-label={`Delete ${student.name}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default StudentManagement
