
const express = require("express");
const { ObjectId } = require("mongodb");

const router = express.Router();

// CREATE: Add a new registration
router.post("/", async (req, res) => {
    try {
        const { name, regNumber, department, event } = req.body;

        if (
            !name?.trim() ||
            !regNumber?.trim() ||
            !department?.trim() ||
            !event?.trim()
        ) {
            return res.status(400).json({
                message: "All registration fields are required."
            });
        }

        const newRegistration = {
            name: name.trim(),
            regNumber: regNumber.trim(),
            department: department.trim(),
            event: event.trim(),
            createdAt: new Date()
        };

        const result = await req.app.locals.db
            .collection("registrations")
            .insertOne(newRegistration);

        res.status(201).json({
            message: "Registration saved successfully.",
            registrationId: result.insertedId
        });

    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({
            message: "Could not save registration."
        });
    }
});


// READ: Retrieve all registrations
router.get("/", async (req, res) => {
    try {
        const registrations = await req.app.locals.db
            .collection("registrations")
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        res.status(200).json(registrations);

    } catch (error) {
        console.error("Fetch registrations error:", error);
        res.status(500).json({
            message: "Could not retrieve registrations."
        });
    }
});


// UPDATE: Edit an existing registration
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, regNumber, department, event } = req.body;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid registration ID."
            });
        }

        if (
            !name?.trim() ||
            !regNumber?.trim() ||
            !department?.trim() ||
            !event?.trim()
        ) {
            return res.status(400).json({
                message: "All registration fields are required."
            });
        }

        const result = await req.app.locals.db
            .collection("registrations")
            .updateOne(
                { _id: new ObjectId(id) },
                {
                    $set: {
                        name: name.trim(),
                        regNumber: regNumber.trim(),
                        department: department.trim(),
                        event: event.trim(),
                        updatedAt: new Date()
                    }
                }
            );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Registration not found."
            });
        }

        res.status(200).json({
            message: "Registration updated successfully."
        });

    } catch (error) {
        console.error("Update registration error:", error);
        res.status(500).json({
            message: "Could not update registration."
        });
    }
});


// DELETE: Remove a registration
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid registration ID."
            });
        }

        const result = await req.app.locals.db
            .collection("registrations")
            .deleteOne({
                _id: new ObjectId(id)
            });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Registration not found."
            });
        }

        res.status(200).json({
            message: "Registration deleted successfully."
        });

    } catch (error) {
        console.error("Delete registration error:", error);
        res.status(500).json({
            message: "Could not delete registration."
        });
    }
});

module.exports = router;
