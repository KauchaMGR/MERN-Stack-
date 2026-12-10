import React, { useState } from 'react'
import Header from './Components/layouts/Header'
import Footer from './Components/layouts/Footer'
import Form from './Components/Form'

import Effect from './Components/Effect'
import Weather from './Components/Weather'
import { UserContext } from './Components/UserContext'  
import Navbar from './Components/Navbar'
import Profile from './Components/Profile'
import Count from './Components/Count'
import Student from './Components/StudentManagement'
import StudentList from './Components/StudentList'
import { BrowserRouter as Router, Link, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import News from './Components/News'
import Contact from './Components/Contact'  
import Login from './Components/Login'
import StudentsDetails from './Components/StudentsDetails'
import DashboardLayout from './Components/layouts/DashboardLayouts'
import Dashboard from './Components/pages/Dashboards'
import Students from './Components/pages/Students'
import Faculty from './Components/pages/Faculty'
import Attendance from './Components/pages/Attendence'
import Settings from './Components/pages/Settings'
import ProtectedRoute from './Components/ProtectedRoute'


function App() {
   const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [bgColor, setBgColor] = useState('white')
const [user, setUser] = useState({ name: 'John Doe', email: 'john.doe@example.com' }) 
  const changeBg = () => {
    setBgColor((prev) => (prev === 'white' ? 'black' : 'white'))
  }

  return (
    // Outer div handles full-screen background and matching text color
    <div
      className={`min-h-screen w-full transition-colors ${
        bgColor === 'black' ? 'bg-black text-white' : 'bg-white text-slate-800'
      }`}
    >
      {/* Inner div constrains content width */}
      <div className="mx-auto max-w-6xl px-4 py-6">
        {/* <Header /> */}
        {/* <Form />
        <Effect />
        <Hooks /> */}
        {/* <Hooks /> 
        <Weather />
        <Footer /> */}
      {/* <UserContext.Provider value={{ user, setUser }}>
        <Navbar />
        <Profile /> 
      </UserContext.Provider> */}
      {/* <Count/> */}
      {/* <Student/>
      <StudentList/> */}

      <Router>
        {/* <nav>
          <Link to="/">Home</Link>{" | "}
          <Link to="/news">News</Link>{" | "}
          <Link to="/contact">Contact</Link>{" | "}
          <Link to="/login">Login</Link>{" | "}

          <Link to="/students/123/John%20Doe">Student 1</Link>{" | "}
          <Link to="/students/1234/Jane%20Smith">Student 2</Link>{" | "}
          <Link to="/students/12345/Bob%20Johnson">Student 3</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/students/:id" element={<StudentsDetails />} />
          <Route path="/students/:id/:name" element={<StudentsDetails />} />





          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="faculty" element={<Faculty />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes> */}
         <Routes>

        {/* <Route
          path="/dashboard"
          element={<DashboardLayout />}
        >

          <Route index element={<h2>Dashboard Overview</h2>} />

          <Route
            path="students"
            element={<Students />}
          />

          <Route
            path="faculty"
            element={<Faculty />}
          />

          <Route
            path="attendance"
            element={<Attendance />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />

        </Route> */}

        {/* Public route */}
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />

        <Route
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
            />
          }
        >

          <Route
            path="/dashboard"
            element={<DashboardLayout />}
          >

            <Route index element={<Dashboard />} />

            <Route
              path="students"
              element={<Students />}
            />

            <Route
              path="faculty"
              element={<Faculty />}
            />

          </Route>

        </Route>


      </Routes>
      </Router>
      
      </div>
    </div>
  )
}


     

export default App
