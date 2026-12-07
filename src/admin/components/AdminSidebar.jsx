import { NavLink } from "react-router-dom";
import "../styles/AdminSidebar.css";

const menuItems = [
    {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: "fa-solid fa-table-columns"
    },
    {
        name: "User Management",
        path: "/admin/users",
        icon: "fa-solid fa-users"
    },
    {
        name: "Assessments",
        path: "/admin/assessments",
        icon: "fa-solid fa-clipboard-list"
    },
    {
        name: "Security Tools",
        path: "/admin/tools",
        icon: "fa-solid fa-shield-halved"
    },
    {
        name: "Reports",
        path: "/admin/reports",
        icon: "fa-solid fa-file-lines"
    }
];

const systemItems = [
    {
        name: "Audit Logs",
        path: "/admin/logs",
        icon: "fa-solid fa-clock-rotate-left"
    },
    {
        name: "System Health",
        path: "/admin/health",
        icon: "fa-solid fa-heart-pulse"
    },
    {
        name: "Settings",
        path: "/admin/settings",
        icon: "fa-solid fa-gear"
    }
];

const AdminSidebar = ({ collapsed }) => {

    const renderMenu = (items) => {
        return items.map((item) => (
            <NavLink
                key={item.path}
                to={item.path}
                title={item.name}
                className={({ isActive }) =>
                    `admin-menu-link ${isActive ? "active" : ""}`
                }
            >
                <i className={item.icon}></i>
                <span>{item.name}</span>
            </NavLink>
        ));
    };

    return (
        <aside
            className={`admin-sidebar ${collapsed ? "collapsed" : ""}`}
        >

            {/* Project Branding */}

            <div className="admin-brand">

                <div className="admin-brand-icon">
                    <i className="fa-solid fa-shield-halved"></i>
                </div>

                <div className="admin-brand-text">
                    <h2>Cyber<span>Eye</span> 360</h2>
                    <p>ADMIN CONSOLE</p>
                </div>

            </div>

            {/* Sidebar Navigation */}

            <nav className="admin-sidebar-nav">

                <div className="admin-menu-group">

                    <p className="admin-menu-heading">
                        WORKSPACE
                    </p>

                    {renderMenu(menuItems)}

                </div>

                <div className="admin-menu-group">

                    <p className="admin-menu-heading">
                        SYSTEM
                    </p>

                    {renderMenu(systemItems)}

                </div>

            </nav>

            {/* Admin Profile */}

            <div className="admin-sidebar-profile">

                <div className="admin-avatar">
                    <i className="fa-solid fa-user-shield"></i>
                </div>

                <div className="admin-profile-info">
                    <h4>Administrator</h4>
                    <p>Admin Account · Demo</p>
                </div>

            </div>

        </aside>
    );
};

export default AdminSidebar;