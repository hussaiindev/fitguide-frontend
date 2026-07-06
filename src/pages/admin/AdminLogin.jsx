import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthContext } from "../../context/AuthContext";
import { AlertContext } from "../../context/AlertContext";

// Hardcoded admin credentials — simplest option since there's no admins table.
// Worth knowing: this string is visible to anyone who inspects the built JS bundle.
// Fine for a course project with one fixed admin account; a real app would check
// this server-side (PHP) instead of in the browser.
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "fitguide123";

const AdminLoginSchema = z.object({
  username: z
    .string()
    .min(3, { message: "Username must be at least 3 characters" })
    .max(20, { message: "Username must be at most 20 characters" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(20, { message: "Password must be at most 20 characters" }),
});

const AdminLogin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(AdminLoginSchema),
  });

  const { login } = useContext(AuthContext);
  const { showAlert } = useContext(AlertContext);
  const navigate = useNavigate();

  function submit(data) {
    if (data.username === ADMIN_USERNAME && data.password === ADMIN_PASSWORD) {
      login({ role: "admin", username: data.username });
      showAlert(`Welcome back, ${data.username}!`, "success");
      navigate("/admin/dashboard");
    } else {
      showAlert("Invalid admin credentials.", "danger");
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "#1a1a2e" }}
    >
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold">Admin Panel</h2>
          <p className="text-muted">FitGuide Admin Access Only</p>
        </div>

        <form onSubmit={handleSubmit(submit)}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Admin username"
              {...register("username")}
            />
            {errors.username && (
              <p className="text-danger small mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Admin password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-danger small mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{ background: "#1a1a2e", color: "white" }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login as Admin"}
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          <Link to="/" className="text-muted">
            ← Back to main site
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
