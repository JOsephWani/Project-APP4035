const express = require("express");
const { ObjectId } = require("mongodb");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.use(requireAuth);

function getRegistrationPayload(body) {
  const payload = {
    name: typeof body.name === "string" ? body.name.trim() : "",
    regNumber: typeof body.regNumber === "string" ? body.regNumber.trim() : "",
    department: typeof body.department === "string" ? body.department.trim() : "",
    event: typeof body.event === "string" ? body.event.trim() : "",
  };

  const missingField = Object.values(payload).some((value) => !value);
  return { payload, isValid: !missingField };
}

router.post("/", async (req, res) => {
  try {
    const { payload, isValid } = getRegistrationPayload(req.body);
    if (!isValid) {
      return res.status(400).json({ message: "All registration fields are required." });
    }

    const result = await req.app.locals.db.collection("registrations").insertOne({
      ...payload,
      createdAt: new Date(),
    });

    return res.status(201).json({
      message: "Registration saved successfully.",
      registrationId: result.insertedId,
    });
  } catch (error) {
    console.error("Registration error:", error.message);
    return res.status(500).json({ message: "Could not save registration." });
  }
});

router.get("/", async (req, res) => {
  try {
    const registrations = await req.app.locals.db
      .collection("registrations")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return res.status(200).json(registrations);
  } catch (error) {
    console.error("Fetch registrations error:", error.message);
    return res.status(500).json({ message: "Could not retrieve registrations." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid registration ID." });
    }

    const { payload, isValid } = getRegistrationPayload(req.body);
    if (!isValid) {
      return res.status(400).json({ message: "All registration fields are required." });
    }

    const result = await req.app.locals.db.collection("registrations").updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...payload, updatedAt: new Date() } },
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Registration not found." });
    }

    return res.status(200).json({ message: "Registration updated successfully." });
  } catch (error) {
    console.error("Update registration error:", error.message);
    return res.status(500).json({ message: "Could not update registration." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid registration ID." });
    }

    const result = await req.app.locals.db.collection("registrations").deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Registration not found." });
    }

    return res.status(200).json({ message: "Registration deleted successfully." });
  } catch (error) {
    console.error("Delete registration error:", error.message);
    return res.status(500).json({ message: "Could not delete registration." });
  }
});

module.exports = router;
