/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Concept 12, Pattern 1: run ONCE on mount.
  // If the user refreshes the page, we don't want them logged out —
  // so we check localStorage for a saved session right away.
  useEffect(() => {
    const storedUser = localStorage.getItem("fitguide_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Called by Login / Register / AdminLogin on successful submit
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("fitguide_user", JSON.stringify(userData));
  };

  // Called by Navbar's Logout button
  const logout = () => {
    setUser(null);
    localStorage.removeItem("fitguide_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
