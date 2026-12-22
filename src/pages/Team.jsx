
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { AuthContext } from "../context/AuthContext";
import API_URL from "../config";
import "./Team.css";

function Team() {
    const { members, setMembers } = useContext(AppContext);
    const { token } = useContext(AuthContext);

    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };

    async function handleAddMember() {
        const name = prompt("Enter member name:");
        if (!name || !name.trim()) return;

        const role = prompt("Enter role: Admin, Manager, or Employee");

        if (!["Admin", "Manager", "Employee"].includes(role)) {
            alert("Invalid role!");
            return;
        }

        const newMember = {
            name: name.trim(),
            role,
            status: "Active"
        };

        try {
            const response = await fetch(`${API_URL}/team`, {
                method: "POST",
                headers,
                body: JSON.stringify(newMember)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to add member");
            }

            const savedMember = await response.json();

            setMembers(prev => [...prev, savedMember]);

            alert("Member added successfully!");

        } catch (error) {
            console.error("Error adding member:", error);
            alert(error.message);
        }
    }

    async function handleEditMember(member) {
        const newName = prompt(
            "Enter new member name:",
            member.name
        );

        if (!newName || !newName.trim()) return;

        const newRole = prompt(
            "Enter new role: Admin, Manager, or Employee",
            member.role
        );

        if (!["Admin", "Manager", "Employee"].includes(newRole)) {
            alert("Invalid role!");
            return;
        }

        const updatedMember = {
            ...member,
            name: newName.trim(),
            role: newRole
        };

        try {
            const response = await fetch(
                `${API_URL}/team/${member.id}`,
                {
                    method: "PUT",
                    headers,
                    body: JSON.stringify(updatedMember)
                }
            );

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to update member");
            }

            const savedMember = await response.json();

            setMembers(prev =>
                prev.map(m =>
                    m.id === member.id ? savedMember : m
                )
            );

            alert("Member updated successfully!");

        } catch (error) {
            console.error("Error updating member:", error);
            alert(error.message);
        }
    }

    async function handleDeleteMember(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this member?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `${API_URL}/team/${id}`,
                {
                    method: "DELETE",
                    headers
                }
            );

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Failed to delete member");
            }

            setMembers(prev =>
                prev.filter(member => member.id !== id)
            );

            alert("Member deleted successfully!");

        } catch (error) {
            console.error("Error deleting member:", error);
            alert(error.message);
        }
    }

    return (
        <div className="team-page">

            <div className="team-header">
                <div>
                    <h1>Team Members</h1>
                    <p>Manage your team members here.</p>
                </div>

                <button
                    className="add-member-btn"
                    onClick={handleAddMember}
                >
                    + Add Member
                </button>
            </div>

            <div className="team-list">

                {members.map((member) => (
                    <div className="team-card" key={member.id}>

                        <div className="member-avatar">
                            {member.name.substring(0, 2).toUpperCase()}
                        </div>

                        <h3>{member.name}</h3>
                        <p>{member.role}</p>
                        <span>{member.status}</span>

                        <div className="action-buttons">

                            <button onClick={() => handleEditMember(member)}>
                                Edit
                            </button>

                            <button onClick={() => handleDeleteMember(member.id)}>
                                Delete
                            </button>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Team;
