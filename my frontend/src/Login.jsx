import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Auth.css";

function Login() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>SecureOps</h1>

        <p>Infrastructure Monitoring System</p>

        <form onSubmit={submit}>

          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button>Login</button>

        </form>

        <span>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </span>

      </div>

    </div>
  );
}

export default Login;