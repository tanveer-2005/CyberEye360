import { useState } from "react";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import { assessmentData } from "../data/dashboardData";

const AssessmentChart = () => {

    const [range, setRange] = useState("7");

    const filteredData = range === "3"
        ? assessmentData.slice(-3)
        : assessmentData;

    return (
        <div className="admin-chart-card">

            <div className="admin-chart-header">

                <h3>
                    <i className="fa-solid fa-chart-line"></i>
                    Assessment Activity
                </h3>

                <select
                    className="admin-chart-select"
                    value={range}
                    onChange={(e) => setRange(e.target.value)}
                    aria-label="Assessment activity period"
                >
                    <option value="7">Last 7 Days</option>
                    <option value="3">Last 3 Days</option>
                </select>

            </div>

            <p className="admin-chart-description">
                Overview of daily security assessment activity
            </p>

            <div className="admin-area-chart">

                <ResponsiveContainer width="100%" height={280}>

                    <AreaChart data={filteredData}>

                        <defs>
                            <linearGradient
                                id="assessmentGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="#06B6D4"
                                    stopOpacity={0.35}
                                />

                                <stop
                                    offset="95%"
                                    stopColor="#06B6D4"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="4 4"
                            stroke="#334155"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="day"
                            stroke="#94A3B8"
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                        />

                        <YAxis
                            stroke="#94A3B8"
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                            allowDecimals={false}
                        />

                        <Tooltip
                            contentStyle={{
                                background: "#111827",
                                border: "1px solid #334155",
                                borderRadius: "8px",
                                color: "#F1F5F9"
                            }}
                            labelStyle={{
                                color: "#F1F5F9"
                            }}
                            itemStyle={{
                                color: "#06B6D4"
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="assessments"
                            name="Assessments"
                            stroke="#06B6D4"
                            strokeWidth={3}
                            fill="url(#assessmentGradient)"
                            dot={{
                                r: 4,
                                fill: "#06B6D4",
                                stroke: "#F1F5F9"
                            }}
                            activeDot={{ r: 6 }}
                            animationDuration={1000}
                        />

                    </AreaChart>

                </ResponsiveContainer>

            </div>

        </div>
    );
};

export default AssessmentChart;