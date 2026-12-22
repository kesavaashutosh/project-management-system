import express from "express";
import projectRoutes from "./projectRoutes.js";
import taskRoutes from "./taskRoutes.js";
import teamRoutes from "./teamRoutes.js";
import authRoutes from "./authRoutes.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to TaskFlow Backend!");
});

// Project routes
app.use("/projects", projectRoutes);

//Tasks routes 
app.use("/tasks", taskRoutes);

app.use("/team", teamRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

export default app;