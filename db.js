const mongoose = require("mongoose");

const connectDatabase = async () => {
  try {
    const connectionInstance = await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB database: " + connectionInstance.connection.host);
  } catch (error) {
    console.error("Failed to connect to MongoDB: " + error.message);
    process.exit(1);
  }
};

module.exports = connectDatabase;
