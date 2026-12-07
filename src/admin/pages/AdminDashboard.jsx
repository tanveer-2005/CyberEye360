import StatCard from "../components/StatCard";
import AssessmentChart from "../components/AssessmentChart";
import SeverityChart from "../components/SeverityChart";
import RecentActivity from "../components/RecentActivity";
import ServiceStatus from "../components/ServiceStatus";

import { dashboardStats } from "../data/dashboardData";

import "../styles/AdminDashboard.css";

const AdminDashboard = () => {

    const today = new Date();

    const formattedDate = today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    const dayName = today.toLocaleDateString("en-IN", {
        weekday: "long"
    });

    return (
        <div className="admin-dashboard">

            {/* Dashboard Header */}

            <div className="admin-dashboard-header">

                <div>

                    <h1>Welcome, Administrator 👋</h1>

                    <p>
                        Monitor and manage the CyberEye 360 platform.
                    </p>

                </div>

                <div className="admin-date-card">

                    <i className="fa-regular fa-calendar-days"></i>

                    <div>
                        <h4>{formattedDate}</h4>
                        <p>{dayName}</p>
                    </div>

                </div>

            </div>

            {/* Demo Data Notice */}

            <p style={{ marginBottom: "16px" }}>
                Dashboard preview — simulated data
            </p>

            {/* Statistics Cards */}

            <div className="admin-stats-grid">

                {dashboardStats.map((stat) => (

                    <StatCard
                        key={stat.id}
                        {...stat}
                    />

                ))}

            </div>

            {/* Dashboard Charts */}

            <div className="admin-charts-grid">

                <AssessmentChart />

                <SeverityChart />

            </div>

            {/* Recent Activity and Service Status */}

            <div className="admin-bottom-grid">

                <RecentActivity />

                <ServiceStatus />

            </div>

        </div>
    );
};

export default AdminDashboard;