import { recentActivity } from "../data/dashboardData";

const RecentActivity = () => {

    return (
        <div className="admin-activity-card">

            {/* Section Header */}

            <div className="admin-section-header">

                <h3>
                    <i className="fa-solid fa-list"></i>
                    Recent Platform Activity
                </h3>

                <span className="admin-demo-label">
                    Demo Data
                </span>

            </div>

            <p className="admin-section-description">
                Latest activities across the platform
            </p>

            {/* Activity List */}

            <div className="admin-activity-list">

                {recentActivity.map((activity) => (

                    <div
                        className="admin-activity-item"
                        key={activity.id}
                    >

                        <div
                            className="admin-activity-icon"
                            style={{
                                color: activity.color,
                                background: `${activity.color}20`
                            }}
                        >
                            <i className={activity.icon}></i>
                        </div>

                        <div className="admin-activity-info">

                            <h4>{activity.title}</h4>

                            <p>{activity.description}</p>

                        </div>

                        <div className="admin-activity-time">

                            <i className="fa-regular fa-clock"></i>

                            <span>{activity.time}</span>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default RecentActivity;