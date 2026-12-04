
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const Task = require("./models/Task");

const app = express();

app.use(cors());
app.use(express.json());

// GET API - Get all tasks
app.get("/api/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        console.log("Error fetching tasks:", error);
        res.status(500).json({
            message: "Failed to fetch tasks"
        });
    }
});

// POST API - Create a task
app.post("/api/tasks", async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const newTask = await Task.create({
            title: title.trim(),
            description: description || ""
        });

        res.status(201).json({
            message: "Task added successfully",
            task: newTask
        });

    } catch (error) {
        console.log("Error adding task:", error);
        res.status(500).json({
            message: "Failed to add task"
        });
    }
});

// PUT API - Update an existing task
app.put("/api/tasks/:id", async (req, res) => {
    try {
        const { title, description, status } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, status },
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        console.log("Error updating task:", error);
        res.status(500).json({
            message: "Failed to update task"
        });
    }
});

// DELETE API - Delete a task
app.delete("/api/tasks/:id", async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully",
            task: deletedTask
        });

    } catch (error) {
        console.log("Error deleting task:", error);

        res.status(500).json({
            message: "Failed to delete task"
        });
    }
});

// Start server after database connection
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`TaskFlow server is running on port ${PORT}`);
    });
});
