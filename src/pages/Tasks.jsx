
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { AuthContext } from "../context/AuthContext";
import API_URL from "../config";
import "./Tasks.css";

function Tasks() {
    const { tasks, setTasks, projects } = useContext(AppContext);
    const { token } = useContext(AuthContext);

    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };

    async function handleAddTask() {
        if (projects.length === 0) {
            alert("Please create a project before adding a task.");
            return;
        }

        const name = prompt("Enter task name:");
        if (!name || !name.trim()) return;

        const projectOptions = projects
            .map((p, index) => `${index + 1}. ${p.name}`)
            .join("\n");

        const choice = prompt(
            `Choose project number:\n${projectOptions}`
        );

        if (choice === null) return;

        const projectIndex = Number(choice) - 1;
        const selectedProject = projects[projectIndex];

        if (!selectedProject) {
            alert("Invalid project selection!");
            return;
        }

        const newTask = {
            name: name.trim(),
            project_id: selectedProject.id,
            status: "Pending"
        };

        try {
            const response = await fetch(`${API_URL}/tasks`, {
                method: "POST",
                headers,
                body: JSON.stringify(newTask)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to add task");
            }

            const savedTask = await response.json();

            setTasks((prev) => [...prev, savedTask]);

            alert("Task added successfully!");

        } catch (error) {
            console.error("Error adding task:", error);
            alert(error.message);
        }
    }

    async function updateTask(task, changes) {
        const updatedTask = {
            ...task,
            ...changes
        };

        try {
            const response = await fetch(
                `${API_URL}/tasks/${task.id}`,
                {
                    method: "PUT",
                    headers,
                    body: JSON.stringify(updatedTask)
                }
            );

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to update task");
            }

            const savedTask = await response.json();

            setTasks((prev) =>
                prev.map((t) =>
                    t.id === task.id ? savedTask : t
                )
            );

        } catch (error) {
            console.error("Error updating task:", error);
            alert(error.message);
        }
    }

    async function handleDeleteTask(id) {
        try {
            const response = await fetch(`${API_URL}/tasks/${id}`, {
                method: "DELETE",
                headers
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to delete task");
            }

            setTasks((prev) =>
                prev.filter((t) => t.id !== id)
            );

            alert("Task deleted successfully!");

        } catch (error) {
            console.error("Error deleting task:", error);
            alert(error.message);
        }
    }

    function getProjectName(projectId) {
        return projects.find(
            (project) => project.id === projectId
        )?.name || "Unknown project";
    }

    return (
        <div className="tasks-page">

            <div className="tasks-header">
                <div>
                    <h1>Tasks</h1>
                    <p>Manage all your tasks here.</p>
                </div>

                <button
                    className="add-task-btn"
                    onClick={handleAddTask}
                >
                    + Add Task
                </button>
            </div>

            <div className="task-summary">

                <div className="task-summary-card">
                    <h3>Total Tasks</h3>
                    <h2>{tasks.length}</h2>
                </div>

                <div className="task-summary-card">
                    <h3>Pending</h3>
                    <h2>
                        {tasks.filter(t => t.status === "Pending").length}
                    </h2>
                </div>

                <div className="task-summary-card">
                    <h3>In Progress</h3>
                    <h2>
                        {tasks.filter(t => t.status === "In Progress").length}
                    </h2>
                </div>

                <div className="task-summary-card">
                    <h3>Completed</h3>
                    <h2>
                        {tasks.filter(t => t.status === "Completed").length}
                    </h2>
                </div>

            </div>

            <div className="task-list-section">
                <h2>Recent Tasks</h2>

                <div className="task-list">

                    {tasks.map((task) => (
                        <div className="task-item" key={task.id}>

                            <div>
                                <h3>{task.name}</h3>
                                <p>{getProjectName(task.project_id)}</p>
                            </div>

                            <div>

                                <select
                                    value={task.status}
                                    onChange={(e) =>
                                        updateTask(task, {
                                            status: e.target.value
                                        })
                                    }
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>

                                <div className="action-buttons">

                                    <button onClick={() => {
                                        const newName = prompt(
                                            "Enter new task name:",
                                            task.name
                                        );

                                        if (!newName || !newName.trim()) return;

                                        updateTask(task, {
                                            name: newName.trim()
                                        });
                                    }}>
                                        Edit
                                    </button>

                                    <button onClick={() =>
                                        handleDeleteTask(task.id)
                                    }>
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>
            </div>

        </div>
    );
}

export default Tasks;
