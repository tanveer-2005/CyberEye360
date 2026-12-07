const StatCard = ({
    title,
    value,
    growth,
    icon,
    color,
    background
}) => {

    return (
        <div className="admin-stat-card">

            <div className="admin-stat-top">

                <div
                    className="admin-stat-icon"
                    style={{
                        color: color,
                        background: background
                    }}
                >
                    <i className={icon}></i>
                </div>

                <span
                    className={`admin-stat-growth ${
                        growth === "0%" ? "neutral" : "positive"
                    }`}
                >
                    <i className={
                        growth === "0%"
                            ? "fa-solid fa-minus"
                            : "fa-solid fa-arrow-trend-up"
                    }></i>

                    {growth}
                </span>

            </div>

            <div className="admin-stat-info">
                <p>{title}</p>
                <h2>{value}</h2>
            </div>

        </div>
    );
};

export default StatCard;