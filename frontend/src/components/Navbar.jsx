import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link className="brand" to="/">
        SmartHire
      </Link>

      <div className="nav-links">
        <Link to="/">Jobs</Link>

        {user?.role === "job_seeker" && (
          <Link to="/my-applications">My Applications</Link>
        )}

        {user?.role === "employer" && (
          <Link to="/employer">Employer Dashboard</Link>
        )}

        {user ? (
          <>
            <span className="welcome">Hi, {user.username}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}