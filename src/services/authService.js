import axios from "axios";

const BASE_URL = "https://fit-guide.xo.je/api";

// ── Auth ──────────────────────────────────────────
export const registerUser = (data) =>
  axios.post(`${BASE_URL}/register.php`, data);
export const loginUser = (data) => axios.post(`${BASE_URL}/login.php`, data);

// ── Profile ───────────────────────────────────────
export const updateProfile  = (data) => axios.post(`${BASE_URL}/profile.php`, data);
export const changePassword = (data) => axios.post(`${BASE_URL}/change_password.php`, data);
export const selectPlan = (data) =>
  axios.post(`${BASE_URL}/select_plan.php`, data);

// ── Exercises ─────────────────────────────────────
export const getExercises = () => axios.get(`${BASE_URL}/exercises.php`);
export const addExercise = (data) =>
  axios.post(`${BASE_URL}/exercises.php`, data);
export const deleteExercise = (id) =>
  axios.delete(`${BASE_URL}/exercises.php`, { data: { id } });

// ── Plans ─────────────────────────────────────────
export const getPlans = () => axios.get(`${BASE_URL}/plans.php`);
export const addPlan = (data) => axios.post(`${BASE_URL}/plans.php`, data);
export const deletePlan = (id) =>
  axios.delete(`${BASE_URL}/plans.php`, { data: { id } });

// ── Nutrition ─────────────────────────────────────
export const getNutrition = () => axios.get(`${BASE_URL}/nutrition.php`);
export const addNutrition = (data) =>
  axios.post(`${BASE_URL}/nutrition.php`, data);
export const deleteNutrition = (id) =>
  axios.delete(`${BASE_URL}/nutrition.php`, { data: { id } });

// ── Users ─────────────────────────────────────────
export const getUsers = () => axios.get(`${BASE_URL}/users.php`);
export const deleteUser = (id) =>
  axios.delete(`${BASE_URL}/users.php`, { data: { id } });

// ── Messages ──────────────────────────────────────
export const getMessages = () => axios.get(`${BASE_URL}/messages.php`);
export const sendMessage = (data) =>
  axios.post(`${BASE_URL}/messages.php`, data);
export const deleteMessage = (id) =>
  axios.delete(`${BASE_URL}/messages.php`, { data: { id } });

// ── Stats (AdminDashboard) ────────────────────────
export const getStats = () => axios.get(`${BASE_URL}/stats.php`);
