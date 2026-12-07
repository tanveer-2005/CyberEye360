import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import { severityData } from "../data/dashboardData";

const SeverityChart = () => {

    const totalFindings = severityData.reduce(
        (total, item) => total + item.value,
        0
    );

    return (
        <div className="admin-chart-card">

            <div className="admin-chart-header">

                <h3>
                    <i className="fa-solid fa-shield-halved"></i>
                    Vulnerability Severity
                </h3>

            </div>

            <p className="admin-chart-description">
                Distribution of security findings by severity
            </p>

            <div className="admin-severity-container">

                <div className="admin-donut-wrapper">

                    <ResponsiveContainer width="100%" height={250}>

                        <PieChart>

                            <Pie
                                data={severityData}
                                cx="50%"
                                cy="50%"
                                innerRadius="60%"
                                outerRadius="85%"
                                dataKey="value"
                                nameKey="name"
                                paddingAngle={3}
                                stroke="none"
                                animationDuration={1000}
                            >

                                {severityData.map((item) => (

                                    <Cell
                                        key={item.name}
                                        fill={item.color}
                                    />

                                ))}

                            </Pie>

                            <Tooltip
                                contentStyle={{
                                    background: "#111827",
                                    border: "1px solid #334155",
                                    borderRadius: "8px",
                                    color: "#F1F5F9"
                                }}
                                itemStyle={{
                                    color: "#F1F5F9"
                                }}
                            />

                        </PieChart>

                    </ResponsiveContainer>

                    <div className="admin-donut-center">
                        <h2>{totalFindings}</h2>
                        <p>Findings</p>
                    </div>

                </div>

                <div className="admin-severity-legend">

                    {severityData.map((item) => (

                        <div
                            key={item.name}
                            className="admin-severity-item"
                        >

                            <span
                                className="admin-severity-dot"
                                style={{
                                    background: item.color
                                }}
                            ></span>

                            <span className="admin-severity-name">
                                {item.name}
                            </span>

                            <span className="admin-severity-value">

                                {item.value} (
                                {totalFindings > 0
                                    ? Math.round(
                                        item.value / totalFindings * 100
                                    )
                                    : 0}
                                %)

                            </span>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
};

export default SeverityChart;