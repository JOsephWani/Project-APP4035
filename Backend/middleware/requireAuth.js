const { ObjectId } = require("mongodb");

async function requireAuth(req, res, next) {
  try {
    const header = req.get("x-user-id");
    const userId = typeof header === "string" ? header.trim() : "";

    if (!userId || !ObjectId.isValid(userId)) {
      return res.status(401).json({ message: "You must be logged in to do that." });
    }

    const user = await req.app.locals.users.findOne(
      { _id: new ObjectId(userId) },
      { projection: { passwordHash: 0 } },
    );

    if (!user) {
      return res.status(401).json({ message: "Your session is not valid. Please log in again." });
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      username: user.username,
    };

    return next();
  } catch (error) {
    console.error("Auth check error:", error.message);
    return res.status(500).json({ message: "Could not verify your login." });
  }
}

module.exports = requireAuth;
