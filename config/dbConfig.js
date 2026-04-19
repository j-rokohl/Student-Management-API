const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Simplified connection call
    await mongoose.connect(process.env.DATABASE_URI); 
    console.log("MongoDB connection attempt successful");
  } catch (err) {
    console.error("Connection error:", err);
    process.exit(1); // Stop the server if the DB doesn't connect
  }
};

module.exports = connectDB;