const dotenv = require("dotenv");
dotenv.config();

const app = require("./src/app");

const port = process.env.PORT || 8000;

const connectDB = require("./src/Config/db");

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});








/* const dotenv = require("dotenv");
dotenv.config(); // Only once, at the very top

const express = require("express");
const connectDB = require("./src/Config/db");

const app = express();
const PORT = process.env.PORT || 8080;

let server;

// Graceful shutdown function
const gracefulShutdown = async (signal) => {
  console.log(`\n${signal} received. Starting graceful shutdown...`);
  
  // Stop accepting new connections
  server.close(async () => {
    console.log("HTTP server closed.");
    
    try {
      // Close MongoDB connection
      await mongoose.connection.close();
      console.log("MongoDB connection closed.");
      process.exit(0);
    } catch (error) {
      console.error("Error during shutdown:", error);
      process.exit(1);
    }
  });
  
  // Force close after 10 seconds
  setTimeout(() => {
    console.error("Forced shutdown after timeout");
    process.exit(1);
  }, 10000);
};

// Handle shutdown signals
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

// Connect to DB and start server
connectDB()
  .then(() => {
    server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to DB:", error);
    process.exit(1);
  }); */