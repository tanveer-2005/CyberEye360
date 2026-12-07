import { serviceStatus } from "../data/dashboardData";

const serviceIcons = {
    1: "fa-solid fa-server",
    2: "fa-solid fa-database",
    3: "fa-solid fa-layer-group",
    4: "fa-solid fa-gears",
    5: "fa-solid fa-brain",
    6: "fa-solid fa-file-lines"
};

const ServiceStatus = () => {

    const onlineServices = serviceStatus.filter(
        (service) => service.status === "Online"
    ).length;

    return (
        <div className="admin-service-card">

            {/* Section Header */}

            <div className="admin-section-header">

                <h3>
                    <i className="fa-solid fa-server"></i>
                    Service Status
                </h3>

                <span className="admin-demo-label">
                    Demo Mode
                </span>

            </div>

            <p className="admin-section-description">
                Backend infrastructure and service availability
            </p>

            {/* Overall Service Status */}

            <div className="admin-service-overview">

                <span>Services Online</span>

                <strong>
                    {onlineServices}/{serviceStatus.length}
                </strong>

            </div>

            <div className="admin-service-progress">

                <div
                    className="admin-service-progress-fill"
                    style={{
                        width: `${
                            serviceStatus.length > 0
                                ? onlineServices /
                                  serviceStatus.length * 100
                                : 0
                        }%`
                    }}
                ></div>

            </div>

            {/* Individual Services */}

            <div className="admin-service-list">

                {serviceStatus.map((service) => (

                    <div
                        className="admin-service-item"
                        key={service.id}
                    >

                        <div className="admin-service-name">

                            <i className={
                                serviceIcons[service.id] ||
                                "fa-solid fa-server"
                            }></i>

                            <span>{service.name}</span>

                        </div>

                        <div
                            className={`admin-service-state ${
                                service.status.toLowerCase()
                            }`}
                        >

                            <span className="admin-service-dot"></span>

                            <span>{service.status}</span>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default ServiceStatus;