import StatusBadge from "./StatusBadge";

const UserTable = ({ users, onView, onEdit, onToggleStatus }) => {

    return (
        <div className="admin-user-table-wrapper">

            <table className="admin-user-table">

                <thead>
                    <tr>
                        <th>User</th>
                        <th>User ID</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Verification</th>
                        <th>Joined Date</th>
                        <th>Assessments</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {users.length === 0 ? (

                        <tr>
                            <td colSpan={8} className="admin-empty-table">
                                No matching users found.
                            </td>
                        </tr>

                    ) : (

                        users.map((user) => (

                            <tr key={user.id}>

                                <td>
                                    <div className="admin-table-user">

                                        <div className="admin-table-avatar">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>

                                        <div>
                                            <h4>{user.name}</h4>
                                            <p>{user.email}</p>
                                        </div>

                                    </div>
                                </td>

                                <td>{user.id}</td>

                                <td>
                                    <span className="admin-role-label">
                                        {user.role}
                                    </span>
                                </td>

                                <td>
                                    <StatusBadge status={user.status} />
                                </td>

                                <td>
                                    <StatusBadge
                                        status={
                                            user.verified
                                                ? "Verified"
                                                : "Unverified"
                                        }
                                    />
                                </td>

                                <td>{user.joinedAt}</td>

                                <td>{user.assessments}</td>

                                <td>

                                    <div className="admin-table-actions">

                                        <button
                                            type="button"
                                            className="admin-action-btn view"
                                            title="View user"
                                            aria-label={`View ${user.name}`}
                                            onClick={() => onView(user)}
                                        >
                                            <i className="fa-solid fa-eye"></i>
                                        </button>

                                        <button
                                            type="button"
                                            className="admin-action-btn edit"
                                            title="Edit user"
                                            aria-label={`Edit ${user.name}`}
                                            onClick={() => onEdit(user)}
                                            disabled={user.role === "Admin"}
                                        >
                                            <i className="fa-solid fa-pen"></i>
                                        </button>

                                        <button
                                            type="button"
                                            className="admin-action-btn suspend"
                                            title={
                                                user.status === "Active"
                                                    ? "Suspend user"
                                                    : "Activate user"
                                            }
                                            aria-label={
                                                user.status === "Active"
                                                    ? `Suspend ${user.name}`
                                                    : `Activate ${user.name}`
                                            }
                                            disabled={user.role === "Admin"}
                                            onClick={() => onToggleStatus(user)}
                                        >
                                            <i className={
                                                user.status === "Active"
                                                    ? "fa-solid fa-user-slash"
                                                    : "fa-solid fa-user-check"
                                            }></i>
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
};

export default UserTable;