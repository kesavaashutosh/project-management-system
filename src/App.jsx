
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Team from "./pages/Team";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Sidebar from "./components/Sidebar";
import { AuthContext } from "./context/AuthContext";

function ProtectedLayout() {
    const { token } = useContext(AuthContext);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div style={{ display: "flex" }}>
            <Sidebar />

            <div style={{ flex: 1, padding: "30px" }}>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/team" element={<Team />} />
                </Routes>
            </div>
        </div>
    );
}

function App() {
    const { token } = useContext(AuthContext);

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={token ? <Navigate to="/" replace /> : <Login />}
                />

                <Route
                    path="/signup"
                    element={token ? <Navigate to="/" replace /> : <Signup />}
                />

                <Route path="/*" element={<ProtectedLayout />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
