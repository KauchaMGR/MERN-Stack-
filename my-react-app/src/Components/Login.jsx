import React from 'react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from "react-router-dom"



function Login({ setIsAuthenticated }) {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const refInput = useRef(null);
    const [password, setPassword] = useState('');

    useEffect(() => {
        refInput.current?.focus();
    }, []);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (email==='admin@123' && password==='admin') {
            alert('Login successful!');
            setIsAuthenticated(true);
            navigate('/dashboard');
        } else {
            alert('Invalid email or password');
        }
    };



  return (
    <div>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <label>Email:</label>
            <input
                type="email"
                name="email"
                value={email}
                ref={refInput}
                onChange={(e) => setEmail(e.target.value)}
            />
            <label>Password:</label>
            <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Login</button>
        </form>
    </div>
  )
}

export default Login
