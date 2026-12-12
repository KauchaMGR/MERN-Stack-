// import { useNavigate} from "react-router-dom";
// import {useState} from "react";
// function Login({ setIsAuthenticated }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState(""); 

//   const navigate = useNavigate();

//   function handleLogin() {
//     if (!email || !password) {
//       alert("Please enter both email and password.");
//       return;
//     }       
//     if (email === "admin@123" && password === "password123") {
//       // Simulate successful login
//       setIsAuthenticated(true);

//       // Navigate to dashboard
//       navigate("/dashboard");
//     }
//     else {
//       alert("Invalid email or password.");
//     }
//   }

//   return (
//     <div>
//       <h1>Login Page</h1>
//       <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button onClick={handleLogin}>
//         Login
//       </button>
//     </div>
//   );
// }

// export default Login;
import React from 'react'
import { useState } from 'react'
function handleChange(e){
  const user=e.target.value
  setName(user)
  localStorage.setItem('username',user)
}

function Login() {
  const [name,setName]= useState(
    ()=>
      localStorage.getItem('username')
    || ""
  );
  return (
    <div>
      <h2>Weellcome :{name || 'guest'}</h2>
      <input type="text"
      name='name'
      placeholder='Enter Your name'
      value={name}
      onChange={handleChange} />
      
    </div>
  )
}

export default Login
