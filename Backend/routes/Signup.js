
const express = require("express");
const bcrypt = require("bcryptjs");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, username, password } = req.body;

    // Validate input
    if (
      typeof name !== "string" ||
      typeof username !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !username.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "Please fill in all fields."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters."
      });
    }

    const users = req.app.locals.users;

    const cleanUsername = username.trim().toLowerCase();

    // Check whether username already exists
    const existingUser = await users.findOne({
      username: cleanUsername
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Username already exists."
      });
    }

    // Encrypt password
    const passwordHash = await bcrypt.hash(password, 10);

    // Save user
    await users.insertOne({
      name: name.trim(),
      username: cleanUsername,
      passwordHash: passwordHash,
      createdAt: new Date()
    });

    return res.status(201).json({
      message: "Signup successful!"
    });

  } catch (error) {
    console.error("Signup error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Username already exists."
      });
    }

    return res.status(500).json({
      message: "Unable to save user."
    });
  }
});

module.exports = router;
