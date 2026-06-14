const mongoose = require("mongoose");

/**
 * Patient Schema
 *
 * Stores patient support requests submitted through the healthcare form.
 * Each submission is enriched with AI-generated fields:
 *   - ticketId: unique identifier for tracking (e.g., CC-A1B2C3)
 *   - priority: urgency level determined by the AI engine
 *   - aiSummary: concise summary of the patient's concern
 *   - suggestedCategory: AI-recommended health concern category
 */
const patientSchema = new mongoose.Schema(
  {
    ticketId: {
      type: String,
      unique: true,
      required: true,
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [0, "Age must be a positive number"],
      max: [150, "Please enter a valid age"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    healthConcern: {
      type: String,
      required: [true, "Health concern category is required"],
      enum: [
        "General Consultation",
        "Mental Health Support",
        "Elderly Care",
        "Child Health",
        "Emergency Assistance",
      ],
    },
    message: {
      type: String,
      required: [true, "A detailed message is required"],
      trim: true,
    },

    // --- AI-Generated Fields ---
    priority: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Medium",
    },
    aiSummary: {
      type: String,
      default: "",
    },
    suggestedCategory: {
      type: String,
      default: "General Consultation",
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

module.exports = mongoose.model("Patient", patientSchema);
