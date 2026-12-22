
import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";
import API_URL from "../config";

export const AppContext = createContext();

export function AppProvider({ children }) {

    const { token } = useContext(AuthContext);

    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [members, setMembers] = useState([]);

    const headers = {
        Authorization: `Bearer ${token}`
    };

    // Fetch projects
    useEffect(() => {
        if (!token) {
            setProjects([]);
            return;
        }

        async function fetchProjects() {
            try {
                const response = await fetch(`${API_URL}/projects`, {
                    headers
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch projects");
                }

                const data = await response.json();
                setProjects(data);
            } catch (error) {
                console.error("Error fetching projects:", error);
            }
        }

        fetchProjects();
    }, [token]);

    // Fetch tasks
    useEffect(() => {
        if (!token) {
            setTasks([]);
            return;
        }

        async function fetchTasks() {
            try {
                const response = await fetch(`${API_URL}/tasks`, {
                    headers
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch tasks");
                }

                const data = await response.json();
                setTasks(data);
            } catch (error) {
                console.error("Error fetching tasks:", error);
            }
        }

        fetchTasks();
    }, [token]);

    // Fetch team members
    useEffect(() => {
        if (!token) {
            setMembers([]);
            return;
        }

        async function fetchMembers() {
            try {
                const response = await fetch(`${API_URL}/team`, {
                    headers
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch team members");
                }

                const data = await response.json();
                setMembers(data);
            } catch (error) {
                console.error("Error fetching team members:", error);
            }
        }

        fetchMembers();
    }, [token]);

    return (
        <AppContext.Provider value={{
            projects,
            setProjects,
            tasks,
            setTasks,
            members,
            setMembers
        }}>
            {children}
        </AppContext.Provider>
    );
}
