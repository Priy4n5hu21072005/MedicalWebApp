const mongoose = require("mongoose");

/**
 * Establishes connection to MongoDB using the URI from environment variables.
 * Uses Mongoose for object modeling and schema validation.
 *
 * In production (Render), set MONGO_URI to your MongoDB Atlas connection string.
 * Locally, you can use a local MongoDB instance or Atlas free tier.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options ensure stable connections across environments
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`📦 MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
