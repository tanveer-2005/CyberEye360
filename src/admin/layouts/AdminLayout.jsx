import { useState } from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";

import "../styles/Admin.css";

const AdminLayout = () => {

    const [collapsed, setCollapsed] = useState(false);

    const toggleSidebar = () => {
        setCollapsed((previous) => !previous);
    };

    return (
        <div className="admin-layout">

            <AdminSidebar collapsed={collapsed} />

            <div className="admin-main">

                <AdminNavbar
                    collapsed={collapsed}
                    toggleSidebar={toggleSidebar}
                />

                <main className="admin-content">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default AdminLayout;