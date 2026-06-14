const Patient = require("../models/Patient");
const Volunteer = require("../models/Volunteer");
const { nanoid } = require("nanoid");
const { analyzeHealthConcern } = require("../utils/aiEngine");

/**
 * Create a new patient support request.
 *
 * Flow:
 * 1. Validate required fields from the request body
 * 2. Run the AI engine to generate priority, summary, and category
 * 3. Generate a unique ticket ID (format: CC-XXXXXX)
 * 4. Save the enriched record to MongoDB
 * 5. Return the complete ticket to the client
 */
const createPatient = async (req, res) => {
  try {
    const { fullName, email, age, city, healthConcern, message } = req.body;

    // Basic validation
    if (!fullName || !email || !age || !city || !healthConcern || !message) {
      return res.status(400).json({
        error: "All fields are required. Please fill out the complete form.",
      });
    }

    // Run AI analysis on the patient's message
    const aiAnalysis = analyzeHealthConcern(message, fullName);

    // Generate a unique, human-readable ticket ID
    const ticketId = `CC-${nanoid(6).toUpperCase()}`;

    // Create and save the patient record
    const patient = new Patient({
      ticketId,
      fullName,
      email,
      age: Number(age),
      city,
      healthConcern,
      message,
      priority: aiAnalysis.priority,
      aiSummary: aiAnalysis.summary,
      suggestedCategory: aiAnalysis.category,
    });

    const savedPatient = await patient.save();

    // Return the complete ticket with AI-generated insights
    res.status(201).json({
      success: true,
      message: "Support request submitted successfully",
      ticket: savedPatient,
    });
  } catch (error) {
    console.error("Error creating patient request:", error.message);

    // Handle Mongoose validation errors gracefully
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: messages.join(", ") });
    }

    res.status(500).json({ error: "Failed to submit support request" });
  }
};

/**
 * Retrieve all patient support requests.
 * Returns records sorted by newest first.
 */
const getPatients = async (_req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.json(patients);
  } catch (error) {
    console.error("Error fetching patients:", error.message);
    res.status(500).json({ error: "Failed to fetch support requests" });
  }
};

/**
 * Get dashboard statistics for the NGO overview.
 *
 * Returns:
 * - Total number of support requests
 * - Total number of registered volunteers
 * - Count of high-priority requests
 * - Latest 5 support requests for the activity feed
 */
const getDashboardStats = async (_req, res) => {
  try {
    const [totalPatients, totalVolunteers, highPriorityCount, latestRequests] =
      await Promise.all([
        Patient.countDocuments(),
        Volunteer.countDocuments(),
        Patient.countDocuments({ priority: "High" }),
        Patient.find().sort({ createdAt: -1 }).limit(5).lean(),
      ]);

    res.json({
      totalPatients,
      totalVolunteers,
      highPriorityCount,
      latestRequests,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error.message);
    res.status(500).json({ error: "Failed to load dashboard data" });
  }
};

module.exports = { createPatient, getPatients, getDashboardStats };
