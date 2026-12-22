
import "./Dashboard.css";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Dashboard() {

    const { projects, tasks } = useContext(AppContext);

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;
    // 3. Prepare chart data
    const taskStatusData = [
        {
            name: "Completed",
            count: completedTasks
        },
        {
            name: "In Progress",
            count: tasks.filter(
                (task) => task.status === "In Progress"
            ).length
        },
        {
            name: "Pending",
            count: pendingTasks
        }
    ];

    // 4. Find maximum count
    const maxTaskCount = Math.max(
        ...taskStatusData.map((item) => item.count),
        1
    );

    return (
        <div>
            <h1>TaskFlow Dashboard</h1>
            <p>Welcome to TaskFlow!</p>

            <div className="dashboard-cards">

                <div className="card">
                    <h3>Total Projects</h3>
                    <h2>{projects.length}</h2>
                </div>

                <div className="card">
                    <h3>Total Tasks</h3>
                    <h2>{tasks.length}</h2>
                </div>

                <div className="card">
                    <h3>Completed Tasks</h3>
                    <h2>{completedTasks}</h2>
                </div>

                <div className="card">
                    <h3>Pending Tasks</h3>
                    <h2>{pendingTasks}</h2>
                </div>

            </div>

            
<div className="charts">

    {/* Task Status Overview */}
    <div className="chart-box">
        <h2>Task Status Overview</h2>

        <div className="status-chart">

            <div className="status-y-axis">
                <span>{maxTaskCount}</span>
                <span>{Math.ceil(maxTaskCount * 0.75)}</span>
                <span>{Math.ceil(maxTaskCount * 0.5)}</span>
                <span>{Math.ceil(maxTaskCount * 0.25)}</span>
                <span>0</span>
            </div>

            <div className="status-chart-content">

                <div className="status-plot">
                    {taskStatusData.map(item => (
                        <div className="status-column" key={item.name}>
                            <div
                                className="status-bar"
                                style={{
                                    height: `${(item.count / maxTaskCount) * 100}%`
                                }}
                            ></div>
                        </div>
                    ))}
                </div>

                <div className="status-x-axis">
                    {taskStatusData.map(item => (
                        <span key={item.name}>
                            {item.name}
                        </span>
                    ))}
                </div>

            </div>
        </div>
    </div>


    {/* Project Progress */}
    <div className="chart-box">
        <h2>Project Progress</h2>

        <div className="progress-chart">

            <div className="y-axis">
                <span>100%</span>
                <span>75%</span>
                <span>50%</span>
                <span>25%</span>
                <span>0%</span>
            </div>

            <div className="chart-content">

                <div className="plot-area">
                    {projects.map(project => (
                        <div className="chart-column" key={project.id}>
                            <div className="bar-area">
                                <div
                                    className="chart-bar"
                                    style={{
                                        height: `${project.progress}%`
                                    }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="x-axis">
                    {projects.map(project => (
                        <span className="project-label" key={project.id}>
                            {project.name}
                        </span>
                    ))}
                </div>

            </div>
        </div>
    </div>

</div>

                        <div className="active-projects">
                <h2>Active Projects</h2>
                <p>Track your ongoing project progress</p>

                <div className="project-list">
                    {projects.map((project) => (
                        <div className="project-card" key={project.id}>
                            <h3>{project.name}</h3>
                            <p>Progress: {project.progress}%</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}

export default Dashboard;