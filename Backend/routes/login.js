
const express = require("express");
const bcrypt = require("bcryptjs");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required."
      });
    }

    const cleanUsername = username.trim().toLowerCase();

    const user = await req.app.locals.users.findOne({
      username: cleanUsername
    });

    console.log("Login username:", cleanUsername);
    console.log("User found:", !!user);
    console.log("Password hash exists:", !!user?.passwordHash);

    if (!user) {
      return res.status(401).json({
        message: "Invalid username or password."
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.passwordHash
    );
    console.log("Password matches:", passwordMatch);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid username or password."
      });
    }

    res.status(200).json({
      message: "Login successful!",
      user: {
        id: user._id,
        name: user.name,
        username: user.username
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      message: "Login failed."
    });
  }
});

module.exports = router;
