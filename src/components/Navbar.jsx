import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg fitguide-navbar">
      <div className="container">
        <Link className="navbar-brand" to="/">
          FitGuide
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          style={{ color: "white" }}
        >
          <span style={{ fontSize: "1.4rem" }}>{isOpen ? "✕" : "☰"}</span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-1">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/exercises">
                Exercises
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/plans">
                Plans
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/nutrition">
                Nutrition
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>
          </ul>

          <div className="d-flex gap-2 align-items-center">
            {/* Theme toggle — calls toggleTheme from ThemeContext */}
            <button
              onClick={toggleTheme}
              className="btn btn-sm btn-outline-light"
              type="button"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            {/* Conditional rendering based on AuthContext's `user` */}
            {user ? (
              <>
                <span className="text-white small">
                  Hi, {user.name || user.username}
                </span>
                <Link to="/profile" className="btn btn-nav-login">
                  My Profile
                </Link>
                <button onClick={handleLogout} className="btn btn-nav-login">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-nav-login">
                  Login
                </Link>
                <Link to="/register" className="btn btn-nav-register">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
