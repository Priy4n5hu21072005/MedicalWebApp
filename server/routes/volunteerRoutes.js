const express = require("express");
const router = express.Router();
const {
  registerVolunteer,
  getVolunteers,
} = require("../controllers/volunteerController");

// POST /api/volunteers — Register a new volunteer
router.post("/", registerVolunteer);

// GET /api/volunteers — Retrieve all registered volunteers
router.get("/", getVolunteers);

module.exports = router;
