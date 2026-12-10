import { useNavigate} from "react-router-dom";
import {useState} from "react";
function Login({ setIsAuthenticated }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 

  const navigate = useNavigate();

  function handleLogin() {
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }       
    if (email === "admin@123" && password === "password123") {
      // Simulate successful login
      setIsAuthenticated(true);

      // Navigate to dashboard
      navigate("/dashboard");
    }
    else {
      alert("Invalid email or password.");
    }
  }

  return (
    <div>
      <h1>Login Page</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;