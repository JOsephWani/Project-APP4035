const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const signupRoutes = require("./routes/signup");
const loginRoutes = require("./routes/login");
const registrationRoutes = require("./routes/registrations");

const app = express();

const PORT = Number(process.env.PORT) || 3000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "class_demo";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: CLIENT_ORIGIN,
  }),
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/signup", signupRoutes);
app.use("/login", loginRoutes);
app.use("/registrations", registrationRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

const client = new MongoClient(MONGO_URL, {
  serverSelectionTimeoutMS: 5000,
});

async function startServer() {
  try {
    await client.connect();
    console.log("MongoDB connected successfully.");

    const db = client.db(DB_NAME);
    app.locals.db = db;
    app.locals.users = db.collection("users");

    await app.locals.users.createIndex({ username: 1 }, { unique: true });

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    await client.close().catch(() => {});
    process.exit(1);
  }
}

startServer();
