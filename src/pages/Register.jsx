import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthContext } from "../context/AuthContext";
import { AlertContext } from "../context/AlertContext";
import { registerUser } from "../services/authService";

const RegisterSchema = z
  .object({
    name: z
      .string()
      .min(2, { message: "Name must be at least 2 characters" })
      .max(30, { message: "Name must be at most 30 characters" }),
    email: z
      .string()
      .email("Invalid email address")
      .max(30, { message: "Email must be at most 30 characters" }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" })
      .max(20, { message: "Password must be at most 20 characters" }),
    confirmPassword: z.string(),
  })

  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RegisterSchema),
  });

  const { login } = useContext(AuthContext);
  const { showAlert } = useContext(AlertContext);
  const navigate = useNavigate();

  async function submit(data) {
    try {
      const response = await registerUser(data);

      if (response.data.success) {
        login(response.data.user);
        showAlert(`Welcome to FitGuide, ${data.name}!`, "success");
        navigate("/");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Something went wrong. Please try again.", "danger");
      console.error(error);
    }
  }

  // function submit(data) {
    
  //   login({ name: data.name, email: data.email });
  //   showAlert(`Account created — welcome, ${data.name}!`, "success");
  //   navigate("/");
  // }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light py-5">
      <div className="card shadow p-4" style={{ width: "420px" }}>
        <h3 className="text-center mb-4 fw-bold">Create an Account</h3>

        <form onSubmit={handleSubmit(submit)}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="Full name"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-danger small mt-1">{errors.name.message}</p>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Email"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-danger small mt-1">{errors.email.message}</p>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-danger small mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label fw-semibold">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              className="form-control"
              placeholder="Confirm password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-danger small mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 mb-3"
          >
            Create Account
          </button>
        </form>

        <p className="text-center mb-0">
          Already have an account?{" "}
          <Link to="/login" className="text-dark fw-semibold">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
