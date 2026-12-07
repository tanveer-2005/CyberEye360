import { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import "../styles/AdminNavbar.css";

const pageTitles = {
    "/admin/dashboard": "Dashboard",
    "/admin/users": "User Management",
    "/admin/assessments": "Assessment Management",
    "/admin/tools": "Security Tools",
    "/admin/reports": "Reports",
    "/admin/logs": "Audit Logs",
    "/admin/health": "System Health",
    "/admin/settings": "Settings"
};

const AdminNavbar = ({ collapsed, toggleSidebar }) => {

    const location = useLocation();

    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const navbarRef = useRef(null);

    const pageTitle = pageTitles[location.pathname] || "Admin Panel";

    useEffect(() => {

        const handleClickOutside = (event) => {
            if (
                navbarRef.current &&
                !navbarRef.current.contains(event.target)
            ) {
                setShowNotifications(false);
                setShowProfile(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setShowNotifications(false);
                setShowProfile(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };

    }, []);

    return (
        <header className="admin-navbar" ref={navbarRef}>

            {/* Left Section */}

            <div className="admin-navbar-left">

                <button
                    type="button"
                    className="admin-toggle-btn"
                    onClick={toggleSidebar}
                    aria-label="Toggle sidebar"
                    aria-expanded={!collapsed}
                >
                    <i className="fa-solid fa-bars"></i>
                </button>

                <div className="admin-page-title">
                    <h3>{pageTitle}</h3>
                    <p>Admin / {pageTitle}</p>
                </div>

            </div>

            {/* Right Section */}

            <div className="admin-navbar-right">

                {/* System Status */}

                <div className="admin-system-status">
                    <span className="admin-status-dot"></span>
                    <span>Demo Mode</span>
                </div>

                {/* Notifications */}

                <div className="admin-dropdown-wrapper">

                    <button
                        type="button"
                        className="admin-notification-btn"
                        aria-label="Notifications"
                        aria-expanded={showNotifications}
                        onClick={() => {
                            setShowNotifications(!showNotifications);
                            setShowProfile(false);
                        }}
                    >
                        <i className="fa-regular fa-bell"></i>
                        <span className="admin-notification-count">2</span>
                    </button>

                    {showNotifications && (

                        <div className="admin-notification-dropdown">

                            <div className="admin-dropdown-heading">
                                <h4>Notifications</h4>
                                <span>2 New</span>
                            </div>

                            <div className="admin-notification-item">

                                <div className="admin-notification-icon">
                                    <i className="fa-solid fa-circle-info"></i>
                                </div>

                                <div>
                                    <h5>Welcome to CyberEye 360</h5>
                                    <p>Admin interface initialized.</p>
                                </div>

                            </div>

                            <div className="admin-notification-item">

                                <div className="admin-notification-icon">
                                    <i className="fa-solid fa-server"></i>
                                </div>

                                <div>
                                    <h5>Frontend Demo Mode</h5>
                                    <p>Backend integration pending.</p>
                                </div>

                            </div>

                        </div>

                    )}

                </div>

                {/* Admin Profile */}

                <div className="admin-dropdown-wrapper">

                    <button
                        type="button"
                        className="admin-navbar-profile"
                        aria-expanded={showProfile}
                        onClick={() => {
                            setShowProfile(!showProfile);
                            setShowNotifications(false);
                        }}
                    >

                        <div className="admin-navbar-avatar">
                            <i className="fa-solid fa-user-shield"></i>
                        </div>

                        <div className="admin-navbar-profile-info">
                            <h4>Administrator</h4>
                            <p>Admin</p>
                        </div>

                        <i className="fa-solid fa-chevron-down admin-chevron"></i>

                    </button>

                    {showProfile && (

                        <div className="admin-profile-dropdown">

                            <div className="admin-dropdown-profile-header">
                                <h4>Administrator</h4>
                                <p>Demo Admin Account</p>
                            </div>

                            <Link
                                to="/admin/settings"
                                onClick={() => setShowProfile(false)}
                            >
                                <i className="fa-solid fa-gear"></i>
                                Admin Settings
                            </Link>

                            <Link
                                to="/"
                                onClick={() => setShowProfile(false)}
                            >
                                <i className="fa-solid fa-globe"></i>
                                Public Website
                            </Link>

                        </div>

                    )}

                </div>

            </div>

        </header>
    );
};

export default AdminNavbar;