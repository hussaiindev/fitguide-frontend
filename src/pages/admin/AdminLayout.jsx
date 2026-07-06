import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function AdminLayout({ children }) {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#f0a500" : "white",
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    background: isActive ? "rgba(255,255,255,0.1)" : "transparent",
    display: "block",
  });

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      <div
        className="d-flex flex-column p-3 text-white"
        style={{ width: "240px", background: "#1a1a2e", minHeight: "100vh" }}
      >
        <h5 className="mb-4 fw-bold">FitGuide Admin</h5>

        <nav className="nav flex-column gap-1">
          <NavLink to="/admin/dashboard" style={linkStyle}>
            📊 Dashboard
          </NavLink>
          <NavLink to="/admin/exercises" style={linkStyle}>
            🏋️ Exercises
          </NavLink>
          <NavLink to="/admin/plans" style={linkStyle}>
            📋 Plans
          </NavLink>
          <NavLink to="/admin/nutrition" style={linkStyle}>
            🥗 Nutrition
          </NavLink>
          <NavLink to="/admin/users" style={linkStyle}>
            👥 Users
          </NavLink>
          <NavLink to="/admin/messages" style={linkStyle}>
            ✉️ Messages
          </NavLink>
        </nav>

        <div className="mt-auto">
          {/* Was a NavLink to "/" — never called logout(), so Navbar kept showing "Hi, admin" */}
          <button
            onClick={handleLogout}
            style={{
              color: "#ff6b6b",
              textDecoration: "none",
              padding: "8px 12px",
              background: "transparent",
              border: "none",
              textAlign: "left",
              width: "100%",
              cursor: "pointer",
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="flex-grow-1 p-4 bg-light">{children}</div>
    </div>
  );
}

export default AdminLayout;
