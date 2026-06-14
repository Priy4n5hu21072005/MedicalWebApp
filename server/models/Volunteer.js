const mongoose = require("mongoose");

/**
 * Volunteer Schema
 *
 * Stores volunteer registration data. Volunteers are individuals
 * who sign up to support the NGO's healthcare initiatives.
 */
const volunteerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    skills: {
      type: String,
      required: [true, "Skills are required"],
      trim: true,
    },
    availability: {
      type: String,
      required: [true, "Availability is required"],
      enum: [
        "Full-time",
        "Part-time",
        "Weekends Only",
        "Flexible",
        "On-call",
      ],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Volunteer", volunteerSchema);
