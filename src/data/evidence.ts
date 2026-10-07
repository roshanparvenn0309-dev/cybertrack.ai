const evidenceData = [
    {
        id: "EV-001",
        timestamp: "08:42:13",
        source: "Authentication Server",
        type: "Login Event",
        severity: "HIGH",
        confidence: "96%",
        status: "Verified"
    },
    {
        id: "EV-002",
        timestamp: "08:51:09",
        source: "Endpoint-04",
        type: "Process Event",
        severity: "CRITICAL",
        confidence: "91%",
        status: "Verified"
    },
    {
        id: "EV-003",
        timestamp: "09:12:42",
        source: "File Server",
        type: "File Access",
        severity: "HIGH",
        confidence: "88%",
        status: "Under Review"
    },
    {
        id: "EV-004",
        timestamp: "09:17:30",
        source: "Network Monitor",
        type: "Connection Attempt",
        severity: "MEDIUM",
        confidence: "75%",
        status: "Verified"
    },
    {
        id: "EV-005",
        timestamp: "09:20:45",
        source: "Endpoint-02",
        type: "Malware Detection",
        severity: "CRITICAL",
        confidence: "90%",
        status: "Under Review"
    },
    {
        id: "EV-006",
        timestamp: "09:25:10",
        source: "Web Application",
        type: "SQL Injection Attempt",
        severity: "HIGH",
        confidence: "85%",
        status: "Verified"
    },
    {
        id: "EV-007",
        timestamp: "09:30:00",
        source: "Firewall",
        type: "Blocked Connection",
        severity: "LOW",
        confidence: "70%",
        status: "Verified"
    },
    {
        id: "EV-008",
        timestamp: "09:35:15",
        source: "Email Server",
        type: "Phishing Attempt",
        severity: "HIGH",
        confidence: "92%",
        status: "Under Review"
    },
    {
        id: "EV-009",
        timestamp: "09:40:20",
        source: "Database Server",
        type: "Unauthorized Access",
        severity: "CRITICAL",
        confidence: "95%",
        status: "Verified"
    },
    {
        id: "EV-010",
        timestamp: "09:45:30",
        source: "User Activity Log",
        type: "Suspicious Activity",
        severity: "MEDIUM",
        confidence: "80%",
        status: "Under Review"
    },
    {
        id: "EV-011",
        timestamp: "09:50:00",
        source: "Backup Server",
        type: "Data Exfiltration",
        severity: "CRITICAL",
        confidence: "89%",
        status: "Verified"
    },
    {
        id: "EV-012",
        timestamp: "09:55:45",
        source: "Network Traffic",
        type: "Anomalous Behavior",
        severity: "HIGH",
        confidence: "87%",
        status: "Under Review"
    }
];

export default evidenceData;