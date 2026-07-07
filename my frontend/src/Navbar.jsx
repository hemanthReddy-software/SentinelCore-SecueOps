import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Dashboard.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h2>🛡️ SentinelCore SecureOps</h2>
        <p>Infrastructure Monitoring Dashboard</p>
      </div>

      <div className="navbar-right">
        {/* <div className="user-text">
          <span>Welcome</span>
          <h4>{user.username || "Admin"}</h4>
        </div> */}

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;