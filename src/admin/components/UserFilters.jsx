const UserFilters = ({
    search,
    setSearch,
    role,
    setRole,
    status,
    setStatus,
    onExport
}) => {

    return (
        <div className="admin-user-filters">

            {/* Search Box */}

            <div className="admin-user-search">

                <i className="fa-solid fa-magnifying-glass"></i>

                <input
                    type="text"
                    placeholder="Search by name, email or ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search users"
                />

            </div>

            {/* Role Filter */}

            <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="admin-filter-select"
                aria-label="Filter by role"
            >
                <option value="All">All Roles</option>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
            </select>

            {/* Status Filter */}

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="admin-filter-select"
                aria-label="Filter by status"
            >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
            </select>

            {/* Export Button */}

            <button
                type="button"
                className="admin-export-btn"
                onClick={onExport}
            >
                <i className="fa-solid fa-download"></i>
                Export CSV
            </button>

        </div>
    );
};

export default UserFilters;