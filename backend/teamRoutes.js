
import express from "express";
import db from "./db.js";
import authMiddleware from "./authMiddleware.js";

const router = express.Router();

// Protect all team routes
router.use(authMiddleware);


// GET - Fetch all team members
router.get("/", async (req, res) => {
    try {
        const [members] = await db.query(
            "SELECT * FROM team WHERE user_id = ?",
            [req.user.id]
        );

        res.json(members);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch team members"
        });
    }
});


// POST - Add a team member
router.post("/", async (req, res) => {
    try {
        const { name, role, status } = req.body;

        if (
            !name || !name.trim() ||
            !role || !role.trim() ||
            !status || !status.trim()
        ) {
            return res.status(400).json({
                message: "Name, role and status are required"
            });
        }

        const [result] = await db.query(
            `INSERT INTO team (user_id, name, role, status)
             VALUES (?, ?, ?, ?)`,
            [req.user.id, name.trim(), role.trim(), status.trim()]
        );

        const [rows] = await db.query(
            "SELECT * FROM team WHERE id = ? AND user_id = ?",
            [result.insertId, req.user.id]
        );

        res.status(201).json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to add team member"
        });
    }
});


// PUT - Update a team member
router.put("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, role, status } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid member ID"
            });
        }

        if (
            !name || !name.trim() ||
            !role || !role.trim() ||
            !status || !status.trim()
        ) {
            return res.status(400).json({
                message: "Name, role and status are required"
            });
        }

        // Check whether this member belongs to the logged-in user
        const [members] = await db.query(
            "SELECT id FROM team WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        if (members.length === 0) {
            return res.status(404).json({
                message: "Team member not found"
            });
        }

        await db.query(
            `UPDATE team
             SET name = ?, role = ?, status = ?
             WHERE id = ? AND user_id = ?`,
            [name.trim(), role.trim(), status.trim(), id, req.user.id]
        );

        const [rows] = await db.query(
            "SELECT * FROM team WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        res.json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to update team member"
        });
    }
});


// DELETE - Delete a team member
router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid member ID"
            });
        }

        const [result] = await db.query(
            "DELETE FROM team WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Team member not found"
            });
        }

        res.json({
            message: "Team member deleted successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to delete team member"
        });
    }
});

export default router;
