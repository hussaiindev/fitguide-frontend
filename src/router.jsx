import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Exercises from "./pages/Exercises";
import Plans from "./pages/Plans";
import Nutrition from "./pages/Nutrition";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageExercises from "./pages/admin/ManageExercises";
import ManagePlans from "./pages/admin/ManagePlans";
import ManageNutrition from "./pages/admin/ManageNutrition";
import ViewUsers from "./pages/admin/ViewUsers";
import ViewMessages from "./pages/admin/ViewMessages";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/profile", element: <Profile /> },
  { path: "/exercises", element: <Exercises /> },
  { path: "/plans", element: <Plans /> },
  { path: "/nutrition", element: <Nutrition /> },
  { path: "/contact", element: <Contact /> },
  { path: "/admin", element: <AdminLogin /> },
  { path: "/admin/dashboard", element: <AdminDashboard /> },
  { path: "/admin/exercises", element: <ManageExercises /> },
  { path: "/admin/plans", element: <ManagePlans /> },
  { path: "/admin/nutrition", element: <ManageNutrition /> },
  { path: "/admin/users", element: <ViewUsers /> },
  { path: "/admin/messages", element: <ViewMessages /> },
]);

export default router;
