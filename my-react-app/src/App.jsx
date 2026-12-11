
import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './Components/pages/Login'
import DashboardLayout from './Components/layouts/DashboardLayouts'

import Dashboard from './Components/pages/Dashboards'
import Students from './Components/pages/Students'
import Faculty from './Components/pages/Faculty'
import Attendance from './Components/pages/Attendence'
import Card from './Components/Card'

function App() {

  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    
    <Routes>
      <Card>
        <h1>Welcome to the MERN Stack Application</h1>
      </Card>

      {/* Login route */}
      <Route
        path="/login"
        element={
          <Login setIsAuthenticated={setIsAuthenticated} />
        }
      />

      {/* Protected dashboard routes */}
      <Route
        path="/dashboard"
        element={
          isAuthenticated
            ? <DashboardLayout />
            : <Navigate to="/login" replace />
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="attendance" element={<Attendance />} />
      </Route>

      {/* Invalid URL */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />

    </Routes>
  )
}

export default App
