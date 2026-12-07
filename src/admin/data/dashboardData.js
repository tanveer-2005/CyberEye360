// Dashboard Statistics

export const dashboardStats = [
    {
        id: 1,
        title: "Total Users",
        value: "128",
        growth: "+12%",
        icon: "fa-solid fa-users",
        color: "#3B82F6",
        background: "rgba(59, 130, 246, 0.12)"
    },
    {
        id: 2,
        title: "Total Assessments",
        value: "342",
        growth: "+8%",
        icon: "fa-solid fa-clipboard-list",
        color: "#06B6D4",
        background: "rgba(6, 182, 212, 0.12)"
    },
    {
        id: 3,
        title: "Active Assessments",
        value: "08",
        growth: "0%",
        icon: "fa-solid fa-wave-square",
        color: "#EAB308",
        background: "rgba(234, 179, 8, 0.12)"
    },
    {
        id: 4,
        title: "Generated Reports",
        value: "286",
        growth: "+15%",
        icon: "fa-solid fa-file-circle-check",
        color: "#22C55E",
        background: "rgba(34, 197, 94, 0.12)"
    }
];

// Assessment Activity

export const assessmentData = [
    { day: "Mon", assessments: 20 },
    { day: "Tue", assessments: 28 },
    { day: "Wed", assessments: 24 },
    { day: "Thu", assessments: 36 },
    { day: "Fri", assessments: 31 },
    { day: "Sat", assessments: 41 },
    { day: "Sun", assessments: 45 }
];

// Vulnerability Severity

export const severityData = [
    { name: "Critical", value: 10, color: "#DC2626" },
    { name: "High", value: 25, color: "#F97316" },
    { name: "Medium", value: 40, color: "#EAB308" },
    { name: "Low", value: 25, color: "#22C55E" }
];

// Recent Platform Activity

export const recentActivity = [
    {
        id: 1,
        title: "New user registered",
        description: "User: student01",
        time: "2 min ago",
        icon: "fa-solid fa-user-plus",
        color: "#3B82F6"
    },
    {
        id: 2,
        title: "Assessment completed",
        description: "Web Security Assessment",
        time: "18 min ago",
        icon: "fa-solid fa-shield-halved",
        color: "#22C55E"
    },
    {
        id: 3,
        title: "Report generated",
        description: "Security_Assessment.pdf",
        time: "32 min ago",
        icon: "fa-solid fa-file-lines",
        color: "#06B6D4"
    },
    {
        id: 4,
        title: "User profile updated",
        description: "User: student02",
        time: "45 min ago",
        icon: "fa-solid fa-user-pen",
        color: "#A78BFA"
    }
];

// Backend Service Status

export const serviceStatus = [
    { id: 1, name: "FastAPI Server", status: "Pending" },
    { id: 2, name: "PostgreSQL Database", status: "Pending" },
    { id: 3, name: "Redis Service", status: "Pending" },
    { id: 4, name: "Celery Worker", status: "Pending" },
    { id: 5, name: "AI Analysis Service", status: "Pending" },
    { id: 6, name: "Report Service", status: "Pending" }
];