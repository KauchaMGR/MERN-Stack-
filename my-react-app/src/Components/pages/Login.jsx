import { useNavigate } from "react-router";

function Login({ setIsAuthenticated }) {

  const navigate = useNavigate();

  function handleLogin() {

    // Simulate successful login
    setIsAuthenticated(true);

    // Navigate to dashboard
    navigate("/dashboard");
  }

  return (
    <div>
      <h1>Login Page</h1>

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;