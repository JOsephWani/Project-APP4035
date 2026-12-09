
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const signupRoutes = require("./routes/Signup");
const loginRoutes = require("./routes/login");
const registrationRoutes = require("./routes/registrations");

const app = express();

const PORT = 3000;
const MONGO_URL = "mongodb://127.0.0.1:27017";

// Middleware
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// API routes
app.use("/signup", signupRoutes);
app.use("/login", loginRoutes);
app.use("/registrations", registrationRoutes);

// MongoDB connection
const client = new MongoClient(MONGO_URL);

async function startServer() {
  try {
    await client.connect();

    console.log("MongoDB connected successfully!");

    const db = client.db("class_demo");

    app.locals.db = db;
    app.locals.users = db.collection("users");

    // Ensure usernames are unique
    await app.locals.users.createIndex(
      { username: 1 },
      { unique: true }
    );

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    await client.close().catch(() => {});
    process.exit(1);
  }
}

startServer();
