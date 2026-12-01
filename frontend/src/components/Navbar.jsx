import { Link, useNavigate } from "react-router-dom";
import { Link2, LogOut } from "lucide-react";

export default function Navbar({ dashboard = false }) {
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem("shortly_token"));

  function logout() {
    localStorage.removeItem("shortly_token");
    localStorage.removeItem("shortly_user");
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-icon"><Link2 size={20} /></span> shortly<span className="brand-dot">.</span></Link>
      <nav className="nav-links">
        {dashboard ? (
          <>
            <Link to="/dashboard" className="nav-item active">Dashboard</Link>
            <button className="nav-button" onClick={logout}><LogOut size={16} /> Logout</button>
          </>
        ) : (
          <>
            <a href="#features" className="nav-item">Features</a>
            {loggedIn ? <Link to="/dashboard" className="button button-small">Dashboard</Link> : <>
              <Link to="/login" className="nav-item">Log in</Link>
              <Link to="/register" className="button button-small">Get started</Link>
            </>}
          </>
        )}
      </nav>
    </header>
  );
}
