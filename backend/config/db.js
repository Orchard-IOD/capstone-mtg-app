const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // stop server if DB fails
    console.error("MongoDB connection error:", error);
    process.exit(1); 
  }
};

module.exports = connectDB;
