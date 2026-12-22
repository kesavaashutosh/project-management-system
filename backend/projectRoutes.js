
import express from "express";
import db from "./db.js";
import authMiddleware from "./authMiddleware.js";

const router = express.Router();

// Authentication middleware
router.use(authMiddleware);

// GET - Fetch all projects
router.get("/", async (req, res) => {
    try {
        const [projects] = await db.query(
            "SELECT * FROM projects WHERE user_id = ?",
            [req.user.id]
        );

        res.json(projects);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to fetch projects"
        });
    }
});

// POST - Create a new project
router.post("/", async (req, res) => {
    try {
        const { name, description, status, progress } = req.body;

        if (!name || !name.trim() || !status) {
            return res.status(400).json({
                message: "Name and status are required"
            });
        }

        const projectProgress = progress ?? 0;

        if (
            !Number.isInteger(projectProgress) ||
            projectProgress < 0 ||
            projectProgress > 100
        ) {
            return res.status(400).json({
                message: "Progress must be between 0 and 100"
            });
        }

        const [result] = await db.query(
            `INSERT INTO projects
            (user_id, name, description, status, progress)
            VALUES (?, ?, ?, ?, ?)`,
            [
                req.user.id,
                name.trim(),
                description || null,
                status,
                projectProgress
            ]
        );

        const [rows] = await db.query(
            "SELECT * FROM projects WHERE id = ? AND user_id = ?",
            [result.insertId, req.user.id]
        );

        res.status(201).json(rows[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to create project"
        });
    }
});

// PUT - Update an existing project
router.put("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const { name, description, status, progress } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        if (!name || !name.trim() || !status) {
            return res.status(400).json({
                message: "Name and status are required"
            });
        }

        const projectProgress = progress ?? 0;

        if (
            !Number.isInteger(projectProgress) ||
            projectProgress < 0 ||
            projectProgress > 100
        ) {
            return res.status(400).json({
                message: "Progress must be between 0 and 100"
            });
        }

        const [result] = await db.query(
            `UPDATE projects
             SET name = ?, description = ?, status = ?, progress = ?
             WHERE id = ? AND user_id = ?`,
            [
                name.trim(),
                description || null,
                status,
                projectProgress,
                id,
                req.user.id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        const [rows] = await db.query(
            "SELECT * FROM projects WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        res.json(rows[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update project"
        });
    }
});

// DELETE - Remove a project
router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        const [result] = await db.query(
            "DELETE FROM projects WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.json({
            message: "Project deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to delete project"
        });
    }
});

export default router;
