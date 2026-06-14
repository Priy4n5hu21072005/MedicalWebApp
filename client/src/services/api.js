import axios from "axios";

/**
 * API Service Layer
 *
 * Centralized HTTP client for communicating with the CareConnect AI backend.
 * Uses Axios with a configurable base URL from environment variables.
 *
 * In development: defaults to http://localhost:5000
 * In production: set VITE_API_URL to your Render backend URL
 */
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Patient Support Requests ───────────────────────────

/**
 * Submit a new patient support request.
 * The backend will enrich this with AI analysis and a ticket ID.
 */
export const submitPatientRequest = async (patientData) => {
  const response = await API.post("/patients", patientData);
  return response.data;
};

/**
 * Fetch all patient support requests (for dashboard).
 */
export const getPatients = async () => {
  const response = await API.get("/patients");
  return response.data;
};

// ─── Volunteer Registration ─────────────────────────────

/**
 * Register a new volunteer with the NGO.
 */
export const registerVolunteer = async (volunteerData) => {
  const response = await API.post("/volunteers", volunteerData);
  return response.data;
};

/**
 * Fetch all registered volunteers.
 */
export const getVolunteers = async () => {
  const response = await API.get("/volunteers");
  return response.data;
};

// ─── Dashboard ──────────────────────────────────────────

/**
 * Fetch dashboard statistics:
 * - Total patients, total volunteers, high priority count
 * - Latest 5 support requests
 */
export const getDashboardStats = async () => {
  const response = await API.get("/patients/dashboard");
  return response.data;
};
