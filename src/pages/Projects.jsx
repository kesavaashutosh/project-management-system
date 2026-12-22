
import "./Projects.css";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { AuthContext } from "../context/AuthContext";
import API_URL from "../config";

function Projects() {
    const { projects, setProjects } = useContext(AppContext);
    const { token } = useContext(AuthContext);

    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };

    async function handleAddProject() {
        const name = prompt("Enter project name:");
        if (!name || !name.trim()) return;

        const description = prompt("Enter project description:");
        if (!description || !description.trim()) return;

        const status = prompt(
            "Enter status: Pending, In Progress, or Completed"
        );

        if (!["Pending", "In Progress", "Completed"].includes(status)) {
            alert("Invalid status!");
            return;
        }

        const newProject = {
            name: name.trim(),
            description: description.trim(),
            status,
            progress: status === "Completed" ? 100 : 0
        };

        try {
            const response = await fetch(`${API_URL}/projects`, {
                method: "POST",
                headers,
                body: JSON.stringify(newProject)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to add project");
            }

            const savedProject = await response.json();

            setProjects((prev) => [...prev, savedProject]);

            alert("Project added successfully!");

        } catch (error) {
            console.error("Error adding project:", error);
            alert(error.message);
        }
    }

    async function handleEditProject(project) {
        const newName = prompt(
            "Enter new project name:",
            project.name
        );

        if (!newName || !newName.trim()) return;

        const updatedProject = {
            ...project,
            name: newName.trim()
        };

        try {
            const response = await fetch(
                `${API_URL}/projects/${project.id}`,
                {
                    method: "PUT",
                    headers,
                    body: JSON.stringify(updatedProject)
                }
            );

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to update project");
            }

            const savedProject = await response.json();

            setProjects((prev) =>
                prev.map((p) =>
                    p.id === project.id ? savedProject : p
                )
            );

            alert("Project updated successfully!");

        } catch (error) {
            console.error("Error updating project:", error);
            alert(error.message);
        }
    }

    async function handleDeleteProject(id) {
        try {
            const response = await fetch(
                `${API_URL}/projects/${id}`,
                {
                    method: "DELETE",
                    headers
                }
            );

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to delete project");
            }

            setProjects((prev) =>
                prev.filter((p) => p.id !== id)
            );

            alert("Project deleted successfully!");

        } catch (error) {
            console.error("Error deleting project:", error);
            alert(error.message);
        }
    }

    return (
        <div className="projects-page">

            <div className="projects-header">
                <div>
                    <h1>Projects</h1>
                    <p>Manage your company projects here.</p>
                </div>

                <button
                    className="add-project-btn"
                    onClick={handleAddProject}
                >
                    + Add Project
                </button>
            </div>

            <div className="projects-list">

                {projects.map((project) => (
                    <div className="project-item" key={project.id}>

                        <h3>{project.name}</h3>
                        <p>{project.description}</p>
                        <span>{project.status}</span>

                        <p>Progress: {project.progress}%</p>

                        <div className="project-progress">
                            <div
                                style={{
                                    width: `${project.progress}%`
                                }}
                            ></div>
                        </div>

                        <div className="action-buttons">

                            <button
                                onClick={() => handleEditProject(project)}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDeleteProject(project.id)}
                            >
                                Delete
                            </button>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Projects;
