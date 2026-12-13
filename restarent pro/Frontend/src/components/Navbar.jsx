import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="brand">
        <span className="brand-mark">🍽</span> Restaurant Menu
      </div>
      <div className="nav-right">
        <span className="badge">
          <span className="uname">{user.username}</span>
          <span className="role-tag">{user.role}</span>
        </span>
        <button className="secondary" onClick={handleLogout}>Log out</button>
      </div>
    </nav>
  );
}

export default Navbar;
