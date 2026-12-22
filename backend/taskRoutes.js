
import express from "express";
import db from "./db.js";
import authMiddleware from "./authMiddleware.js";

const router = express.Router();

// Authentication middleware
router.use(authMiddleware);

// GET - Fetch all tasks
router.get("/", async (req, res) => {
    try {
        const [tasks] = await db.query(
            `SELECT * FROM tasks
             WHERE user_id = ?`,
            [req.user.id]
        );

        res.json(tasks);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to fetch tasks"
        });
    }
});


// POST - Create a new task
router.post("/", async (req, res) => {
    try {
        const { name, project_id, status } = req.body;

        if (!name || !name.trim() || !project_id || !status) {
            return res.status(400).json({
                message: "Name, project ID and status are required"
            });
        }

        const projectId = Number(project_id);

        if (!Number.isInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        // Check whether the project belongs to this user
        const [projects] = await db.query(
            "SELECT id FROM projects WHERE id = ? AND user_id = ?",
            [projectId, req.user.id]
        );

        if (projects.length === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        const [result] = await db.query(
            `INSERT INTO tasks
             (user_id, project_id, name, status)
             VALUES (?, ?, ?, ?)`,
            [
                req.user.id,
                projectId,
                name.trim(),
                status
            ]
        );

        const [rows] = await db.query(
            "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
            [result.insertId, req.user.id]
        );

        res.status(201).json(rows[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to create task"
        });
    }
});


// PUT - Update an existing task
router.put("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const { name, project_id, status } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        if (!name || !name.trim() || !project_id || !status) {
            return res.status(400).json({
                message: "Name, project ID and status are required"
            });
        }

        const projectId = Number(project_id);

        if (!Number.isInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        // Check project ownership
        const [projects] = await db.query(
            "SELECT id FROM projects WHERE id = ? AND user_id = ?",
            [projectId, req.user.id]
        );

        if (projects.length === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        const [result] = await db.query(
            `UPDATE tasks
             SET name = ?, project_id = ?, status = ?
             WHERE id = ? AND user_id = ?`,
            [
                name.trim(),
                projectId,
                status,
                id,
                req.user.id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const [rows] = await db.query(
            "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        res.json(rows[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update task"
        });
    }
});


// DELETE - Delete a task
router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const [result] = await db.query(
            "DELETE FROM tasks WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to delete task"
        });
    }
});

export default router;
