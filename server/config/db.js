
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const options = {};

    if (process.env.MONGODB_DATABASE) {
      options.dbName = process.env.MONGODB_DATABASE;
    }

    await mongoose.connect(process.env.MONGODB_URI, options);

    console.log("MongoDB connected successfully");
    console.log(`Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
