
import { useState, useContext, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    FolderKanban,
    ListTodo,
    Users,
    LogOut,
    Menu,
    X,
    Zap
} from "lucide-react";

import { AuthContext } from "../context/AuthContext";
import "./Sidebar.css";

function Sidebar() {
    const [isOpen, setIsOpen] = useState(true);
    const sidebarRef = useRef(null);

    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    // Close sidebar when clicking outside on mobile
    useEffect(() => {
        function handleOutsideClick(event) {
            if (
                window.innerWidth <= 768 &&
                sidebarRef.current &&
                !sidebarRef.current.contains(event.target) &&
                !event.target.closest(".menu-btn")
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    function handleNavigation() {
        if (window.innerWidth <= 768) {
            setIsOpen(false);
        }
    }

    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    const links = [
        { name: "Dashboard", path: "/", icon: LayoutDashboard },
        { name: "Projects", path: "/projects", icon: FolderKanban },
        { name: "Tasks", path: "/tasks", icon: ListTodo },
        { name: "Team", path: "/team", icon: Users }
    ];

    return (
        <>
            <button
                className="menu-btn"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle sidebar"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <aside
                ref={sidebarRef}
                className={`sidebar ${isOpen ? "open" : ""}`}
            >
                <div className="sidebar-logo">
                    <div className="logo-icon">
                        <Zap size={23} />
                    </div>
                    <h2>TaskFlow</h2>
                </div>

                <p className="sidebar-label">MAIN MENU</p>

                <nav>
                    {links.map((link) => {
                        const Icon = link.icon;
                        const active = location.pathname === link.path;

                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={active ? "active" : ""}
                                onClick={handleNavigation}
                            >
                                <Icon size={20} />
                                <span>{link.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="sidebar-bottom">
                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
