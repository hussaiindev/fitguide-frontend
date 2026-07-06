import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AlertContext } from "../context/AlertContext";
import { sendMessage } from "../services/authService";

const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(30),
  email: z.string().email("Invalid email address").max(30),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(500),
});

const Contact = () => {
  const { showAlert } = useContext(AlertContext);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ContactSchema),
  });

  async function submit(data) {
    try {
      const response = await sendMessage(data);
      if (response.data.success) {
        showAlert("Your message has been sent!", "success");
        reset();
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Something went wrong. Please try again.", "danger");
      console.error(error);
    }
  }

  return (
    <>
      <Navbar />
      <div
        className="d-flex justify-content-center align-items-center py-5"
        style={{ minHeight: "70vh" }}
      >
        <div className="card shadow p-4" style={{ width: "420px" }}>
          <h3 className="text-center mb-4 fw-bold">Get In Touch</h3>

          <form onSubmit={handleSubmit(submit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input className="form-control" {...register("name")} />
              {errors.name && (
                <p className="text-danger small mt-1">{errors.name.message}</p>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input className="form-control" {...register("email")} />
              {errors.email && (
                <p className="text-danger small mt-1">{errors.email.message}</p>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                className="form-control"
                rows="4"
                {...register("message")}
              />
              {errors.message && (
                <p className="text-danger small mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-dark w-100"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
