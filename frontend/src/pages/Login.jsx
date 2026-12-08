import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const user = await login(username, password);

      if (user.role === "employer") {
        navigate("/employer");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err.response?.data);
      setError(
        err.response?.data?.detail ||
          JSON.stringify(err.response?.data) ||
          "Login failed. Check your username and password."
      );
    }
  }

  return (
    <div className="form-container">
      <h1>Login to SmartHire</h1>

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}