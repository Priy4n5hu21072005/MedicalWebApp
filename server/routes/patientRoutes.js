const express = require("express");
const router = express.Router();
const {
  createPatient,
  getPatients,
  getDashboardStats,
} = require("../controllers/patientController");

// POST /api/patients — Submit a new patient support request
router.post("/", createPatient);

// GET /api/patients — Retrieve all support requests
router.get("/", getPatients);

// GET /api/patients/dashboard — Get dashboard statistics
router.get("/dashboard", getDashboardStats);

module.exports = router;
