import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthContext } from "../context/AuthContext";
import { AlertContext } from "../context/AlertContext";
import { loginUser } from "../services/authService";

const Login = () => {
  const LoginSchema = z.object({
    email: z.string().email("Invalid email address").max(50),
    password: z.string().min(6).max(20),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(LoginSchema),
  });

  const { login } = useContext(AuthContext);
  const { showAlert } = useContext(AlertContext);
  const navigate = useNavigate();

  async function submit(data) {
    try {
      const response = await loginUser(data); 

      if (response.data.success) {
        
        login(response.data.user);
        showAlert(`Welcome back, ${response.data.user.name}!`, "success");
        navigate("/");
      } else {
        
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      
      showAlert("Something went wrong. Please try again.", "danger");
      console.error(error);
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4 fw-bold">Login to FitGuide</h3>

        <form onSubmit={handleSubmit(submit)} >
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter your email"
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
              placeholder="Enter your password"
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
            className="btn btn-dark w-100 mb-3"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mb-0">
          Don't have an account?{" "}
          <Link to="/register" className="text-dark fw-semibold">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

// import { useForm } from "react-hook-form";
// import { Link, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { AuthContext } from "../context/AuthContext";
// import { AlertContext } from "../context/AlertContext";

// const Login = () => {
//   const LoginSchema = z.object({
//     email: z
//       .string()
//       .email("Invalid email address")
//       .max(20, { message: "Email must be at most 20 characters" }),
//     password: z
//       .string()
//       .min(6, { message: "Password must be at least 6 characters" })
//       .max(20, { message: "Password must be at most 20 characters" }),
//   });

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: zodResolver(LoginSchema),
//   });

//   // Concept 11: consume two contexts in one component
//   const { login } = useContext(AuthContext);
//   const { showAlert } = useContext(AlertContext);
//   const navigate = useNavigate();

//   function submit(data) {
//     login({ name: data.email.split("@")[0], email: data.email });
//     showAlert(`Welcome back, ${data.email}!`, "success");
//     navigate("/"); // restore this line
//   }

//   return (
//     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
//       <div className="card shadow p-4" style={{ width: "400px" }}>
//         <h3 className="text-center mb-4 fw-bold">Login to FitGuide</h3>

//         <form onSubmit={handleSubmit(submit)}>
//           <div className="mb-3">
//             <label htmlFor="email" className="form-label fw-semibold">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               className="form-control"
//               placeholder="Enter your email"
//               {...register("email")}
//             />
//             {errors.email && (
//               <p className="text-danger small mt-1">{errors.email.message}</p>
//             )}
//           </div>

//           <div className="mb-3">
//             <label htmlFor="password" className="form-label fw-semibold">
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               className="form-control"
//               placeholder="Enter your password"
//               {...register("password")}
//             />
//             {errors.password && (
//               <p className="text-danger small mt-1">
//                 {errors.password.message}
//               </p>
//             )}
//           </div>

//           <button
//             type="submit"
//             className="btn btn-dark w-100 mb-3"
//           >
//             Login
//           </button>
//         </form>

//         <p className="text-center mb-0">
//           Don't have an account?{" "}
//           <Link to="/register" className="text-dark fw-semibold">
//             Register here
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;
