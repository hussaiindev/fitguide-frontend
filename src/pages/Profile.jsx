import { useState, useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { AlertContext } from "../context/AlertContext";
import {
  updateProfile,
  changePassword,
  getPlans,
  selectPlan,
} from "../services/authService";

const InfoSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(30),
  email: z.string().email("Invalid email address").max(30),
});

const PasswordSchema = z
  .object({
    currentPassword: z.string().min(6).max(20),
    newPassword: z.string().min(6).max(20),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  });

const Profile = () => {
  const { user, login } = useContext(AuthContext);
  const { showAlert } = useContext(AlertContext);

  // ── Plan selection state ──
  const [plans, setPlans] = useState([]);
  const [selectedPlanId, setSelectedPlanId] = useState("");

  useEffect(() => {
    async function fetchPlans() {
      try {
        const response = await getPlans();
        if (response.data.success) {
          setPlans(response.data.plans);
        }
      } catch (error) {
        console.error(error);
      }
    }
    fetchPlans();
  }, []);

  // Number() casts guard against PHP/JS numeric-type mismatches when comparing IDs
  const currentPlan = plans.find(
    (p) => Number(p.id) === Number(user?.current_plan_id),
  );

  const handlePlanSave = async () => {
    if (!selectedPlanId) return;
    try {
      const response = await selectPlan({
        id: user.id,
        planId: selectedPlanId,
      });
      if (response.data.success) {
        login({ ...user, current_plan_id: Number(selectedPlanId) });
        showAlert("Your plan has been updated!", "success");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to update your plan.", "danger");
      console.error(error);
    }
  };

  // ── Info form ──
  const {
    register: registerInfo,
    handleSubmit: handleInfoSubmit,
    formState: { errors: infoErrors, isSubmitting: infoSubmitting },
  } = useForm({
    resolver: zodResolver(InfoSchema),
    defaultValues: { name: user?.name, email: user?.email },
  });

  // ── Password form ──
  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPassword,
    formState: { errors: passwordErrors, isSubmitting: passwordSubmitting },
  } = useForm({
    resolver: zodResolver(PasswordSchema),
  });

  async function submitInfo(data) {
    try {
      const response = await updateProfile({ id: user.id, ...data });
      if (response.data.success) {
        login(response.data.user);
        showAlert("Profile updated successfully!", "success");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Something went wrong. Please try again.", "danger");
      console.error(error);
    }
  }

  async function submitPassword(data) {
    try {
      const response = await changePassword({ id: user.id, ...data });
      if (response.data.success) {
        showAlert("Password changed successfully!", "success");
        resetPassword();
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Something went wrong. Please try again.", "danger");
      console.error(error);
    }
  }

  if (!user) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
        <p className="mb-3">You need to be logged in to view your profile.</p>
        <Link to="/login" className="btn btn-dark">
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light py-5">
      <div style={{ width: "420px" }}>
        {/* ── Account Info ── */}
        <div className="card shadow p-4 mb-4">
          <h4 className="fw-bold mb-4">My Profile</h4>
          <form onSubmit={handleInfoSubmit(submitInfo)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input className="form-control" {...registerInfo("name")} />
              {infoErrors.name && (
                <p className="text-danger small mt-1">
                  {infoErrors.name.message}
                </p>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input className="form-control" {...registerInfo("email")} />
              {infoErrors.email && (
                <p className="text-danger small mt-1">
                  {infoErrors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-dark w-100"
              disabled={infoSubmitting}
            >
              {infoSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>

        {/* ── Current Plan ── */}
        <div className="card shadow p-4 mb-4">
          <h5 className="fw-bold mb-3">My Workout Plan</h5>
          <p className="text-muted mb-3">
            {currentPlan ? (
              <>
                You're currently following <strong>{currentPlan.name}</strong> (
                {currentPlan.level}).
              </>
            ) : (
              "You haven't selected a plan yet."
            )}
          </p>

          <select
            className="form-select mb-3"
            value={selectedPlanId}
            onChange={(e) => setSelectedPlanId(e.target.value)}
          >
            <option value="">-- Select a plan --</option>
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name} ({plan.level})
              </option>
            ))}
          </select>

          <button
            className="btn btn-success w-100"
            onClick={handlePlanSave}
            disabled={!selectedPlanId}
          >
            {currentPlan ? "Change Plan" : "Select This Plan"}
          </button>
        </div>

        {/* ── Change Password ── */}
        <div className="card shadow p-4">
          <h5 className="fw-bold mb-4">Change Password</h5>
          <form onSubmit={handlePasswordSubmit(submitPassword)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Current Password</label>
              <input
                type="password"
                className="form-control"
                {...registerPassword("currentPassword")}
              />
              {passwordErrors.currentPassword && (
                <p className="text-danger small mt-1">
                  {passwordErrors.currentPassword.message}
                </p>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">New Password</label>
              <input
                type="password"
                className="form-control"
                {...registerPassword("newPassword")}
              />
              {passwordErrors.newPassword && (
                <p className="text-danger small mt-1">
                  {passwordErrors.newPassword.message}
                </p>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Confirm New Password
              </label>
              <input
                type="password"
                className="form-control"
                {...registerPassword("confirmNewPassword")}
              />
              {passwordErrors.confirmNewPassword && (
                <p className="text-danger small mt-1">
                  {passwordErrors.confirmNewPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-outline-dark w-100"
              disabled={passwordSubmitting}
            >
              {passwordSubmitting ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
