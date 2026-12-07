import { useState } from "react";

import StatCard from "../components/StatCard";
import UserFilters from "../components/UserFilters";
import UserTable from "../components/UserTable";
import Pagination from "../components/Pagination";

import { initialUsers } from "../data/usersData";

import "../styles/AdminDashboard.css";
import "../styles/UserManagement.css";

const UserManagement = () => {

    const [users, setUsers] = useState(initialUsers);

    const [search, setSearch] = useState("");
    const [role, setRole] = useState("All");
    const [status, setStatus] = useState("All");

    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 5;

    // User Statistics

    const userStats = [
        {
            id: 1,
            title: "Total Users",
            value: users.length,
            growth: "0%",
            icon: "fa-solid fa-users",
            color: "#3B82F6",
            background: "#3B82F620"
        },
        {
            id: 2,
            title: "Active Users",
            value: users.filter(
                user => user.status === "Active"
            ).length,
            growth: "0%",
            icon: "fa-solid fa-user-check",
            color: "#22C55E",
            background: "#22C55E20"
        },
        {
            id: 3,
            title: "Suspended Users",
            value: users.filter(
                user => user.status === "Suspended"
            ).length,
            growth: "0%",
            icon: "fa-solid fa-user-slash",
            color: "#F87171",
            background: "#F8717120"
        },
        {
            id: 4,
            title: "Verified Users",
            value: users.filter(
                user => user.verified
            ).length,
            growth: "0%",
            icon: "fa-solid fa-shield-halved",
            color: "#06B6D4",
            background: "#06B6D420"
        }
    ];

    // Search and Filtering

    const filteredUsers = users.filter((user) => {

        const searchText = search.toLowerCase().trim();

        const matchesSearch =
            user.name.toLowerCase().includes(searchText) ||
            user.email.toLowerCase().includes(searchText) ||
            user.id.toLowerCase().includes(searchText);

        const matchesRole =
            role === "All" || user.role === role;

        const matchesStatus =
            status === "All" || user.status === status;

        return matchesSearch && matchesRole && matchesStatus;
    });

    // Pagination

    const totalPages = Math.max(
        1,
        Math.ceil(filteredUsers.length / itemsPerPage)
    );

    const safePage = Math.min(currentPage, totalPages);

    const displayedUsers = filteredUsers.slice(
        (safePage - 1) * itemsPerPage,
        safePage * itemsPerPage
    );

    // Temporary View Function

    const handleView = (user) => {
        alert(
            `Name: ${user.name}\n` +
            `Email: ${user.email}\n` +
            `Role: ${user.role}\n` +
            `Status: ${user.status}`
        );
    };

    // Temporary Edit Function

    const handleEdit = () => {
        alert("Edit user dialog will be added in the next step.");
    };

    // Simulated Account Status Update

    const handleToggleStatus = (user) => {

        if (user.role === "Admin") return;

        const newStatus = user.status === "Active"
            ? "Suspended"
            : "Active";

        const confirmed = window.confirm(
            `Change ${user.name} to ${newStatus}?`
        );

        if (!confirmed) return;

        setUsers(previousUsers =>
            previousUsers.map(item =>
                item.id === user.id
                    ? { ...item, status: newStatus }
                    : item
            )
        );
    };

    // Export Filtered Demo Records

    const handleExport = () => {

        const headers = [
            "User ID",
            "Name",
            "Email",
            "Role",
            "Status",
            "Verified",
            "Joined Date",
            "Assessments"
        ];

        const rows = filteredUsers.map(user => [
            user.id,
            user.name,
            user.email,
            user.role,
            user.status,
            user.verified ? "Yes" : "No",
            user.joinedAt,
            user.assessments
        ]);

        const escapeCell = (value) => {
            let text = String(value);

            if (/^[\s]*[=+\-@]/.test(text)) {
                text = "'" + text;
            }

            return `"${text.replace(/"/g, '""')}"`;
        };

        const csvContent = [headers, ...rows]
            .map(row => row.map(escapeCell).join(","))
            .join("\r\n");

        const blob = new Blob(
            [csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "CyberEye360_Demo_Users.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    return (
        <div className="admin-user-management">

            {/* Page Header */}

            <div className="admin-users-header">
                <h1>User Management</h1>
                <p>Manage and monitor CyberEye 360 users.</p>
                <span>Demo accounts — frontend simulation</span>
            </div>

            {/* Statistics */}

            <div className="admin-stats-grid">

                {userStats.map(stat => (
                    <StatCard key={stat.id} {...stat} />
                ))}

            </div>

            {/* User Management Card */}

            <div className="admin-users-card">

                <div className="admin-users-card-header">

                    <h3>
                        <i className="fa-solid fa-users"></i>
                        Registered Users
                    </h3>

                    <span>{filteredUsers.length} Records</span>

                </div>

                <UserFilters
                    search={search}
                    setSearch={(value) => {
                        setSearch(value);
                        setCurrentPage(1);
                    }}
                    role={role}
                    setRole={(value) => {
                        setRole(value);
                        setCurrentPage(1);
                    }}
                    status={status}
                    setStatus={(value) => {
                        setStatus(value);
                        setCurrentPage(1);
                    }}
                    onExport={handleExport}
                />

                <UserTable
                    users={displayedUsers}
                    onView={handleView}
                    onEdit={handleEdit}
                    onToggleStatus={handleToggleStatus}
                />

                <Pagination
                    currentPage={safePage}
                    totalPages={totalPages}
                    setCurrentPage={setCurrentPage}
                    totalItems={filteredUsers.length}
                    itemsPerPage={itemsPerPage}
                />

            </div>

        </div>
    );
};

export default UserManagement;