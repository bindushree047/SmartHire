import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "job_seeker",
    phone: "",
    company_name: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const user = await register(formData);

      if (user.role === "employer") {
        navigate("/employer");
      } else {
        navigate("/");
      }
    } catch (err) {
      const message = err.response?.data;
      setError(
        typeof message === "object"
          ? JSON.stringify(message)
          : "Registration failed. Please check your details."
      );
    }
  }

  return (
    <div className="form-container">
      <h1>Create a SmartHire Account</h1>

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <label>Account type</label>
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="job_seeker">Job Seeker</option>
          <option value="employer">Employer</option>
        </select>

        <label>Phone</label>
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        {formData.role === "employer" && (
          <>
            <label>Company Name</label>
            <input
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              required
            />
          </>
        )}

        {error && <p className="error">{error}</p>}

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}