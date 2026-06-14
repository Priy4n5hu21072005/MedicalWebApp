const Volunteer = require("../models/Volunteer");

/**
 * Register a new volunteer.
 *
 * Validates required fields and saves the volunteer record to MongoDB.
 * Returns a success confirmation with the saved data.
 */
const registerVolunteer = async (req, res) => {
  try {
    const { name, email, phone, skills, availability } = req.body;

    // Basic validation
    if (!name || !email || !phone || !skills || !availability) {
      return res.status(400).json({
        error: "All fields are required. Please complete the form.",
      });
    }

    const volunteer = new Volunteer({
      name,
      email,
      phone,
      skills,
      availability,
    });

    const savedVolunteer = await volunteer.save();

    res.status(201).json({
      success: true,
      message: "Volunteer registered successfully! Thank you for joining us.",
      volunteer: savedVolunteer,
    });
  } catch (error) {
    console.error("Error registering volunteer:", error.message);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: messages.join(", ") });
    }

    res.status(500).json({ error: "Failed to register volunteer" });
  }
};

/**
 * Retrieve all registered volunteers.
 * Returns records sorted by newest first.
 */
const getVolunteers = async (_req, res) => {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    res.json(volunteers);
  } catch (error) {
    console.error("Error fetching volunteers:", error.message);
    res.status(500).json({ error: "Failed to fetch volunteers" });
  }
};

module.exports = { registerVolunteer, getVolunteers };
