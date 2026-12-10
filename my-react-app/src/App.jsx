import { Routes, Route } from 'react-router-dom'

import DashboardLayout from './Components/layouts/DashboardLayouts'

import Dashboard from './Components/pages/Dashboards'
import Students from './Components/pages/Students'
import Faculty from './Components/pages/Faculty'
import Attendance from './Components/pages/Attendence'
import Login from './Components/pages/Login'

function App() {
  return (
    <Routes>
       <Route path="/login" element={<Login />} />

      <Route path='dashboard' element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="attendance" element={<Attendance />} />

      </Route>
       {/* Invalid routes */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    
    </Routes>
  )
}

export default App