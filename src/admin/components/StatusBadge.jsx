const StatusBadge = ({ status }) => {

    const statusColors = {
        Active: "#22C55E",
        Suspended: "#F87171",
        Verified: "#06B6D4",
        Unverified: "#EAB308",
        Completed: "#22C55E",
        Pending: "#EAB308",
        Running: "#3B82F6",
        Failed: "#F87171",
        Online: "#22C55E",
        Offline: "#F87171"
    };

    const color = statusColors[status] || "#94A3B8";

    return (
        <span
            className="admin-status-badge"
            style={{
                color: color,
                backgroundColor: `${color}18`
            }}
        >
            <span
                className="admin-status-badge-dot"
                style={{ backgroundColor: color }}
            ></span>

            {status}
        </span>
    );
};

export default StatusBadge;