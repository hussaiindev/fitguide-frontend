/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from "react";

export const AlertContext = createContext();

export const AlertProvider = ({ children }) => {
  // alert is either null, or { message, type }
  const [alert, setAlert] = useState(null);

  // Called from anywhere: showAlert("Exercise deleted!", "danger")
  const showAlert = (message, type = "success") => {
    setAlert({ message, type });
  };

  useEffect(() => {
    if (!alert) return;

    const timer = setTimeout(() => {
      setAlert(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [alert]);

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}

      {/* Rendered globally, on top of every page */}
      {alert && (
        <div className={`alert alert-${alert.type} fitguide-alert`}>
          {alert.message}
        </div>
      )}
    </AlertContext.Provider>
  );
};
