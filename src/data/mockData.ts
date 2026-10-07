const mockData = {
  investigations: [
    {
      id: "INC-2026-1042",
      severity: "CRITICAL",
      status: "Active",
      primaryAccount: "employee01",
      affectedAssets: 8,
      riskScore: 72,
      created: "Today",
    },
    {
      id: "INC-2026-1038",
      severity: "HIGH",
      status: "Monitoring",
      primaryAccount: "admin02",
      affectedAssets: 4,
      riskScore: 61,
      created: "Yesterday",
    },
    {
      id: "INC-2026-1031",
      severity: "MEDIUM",
      status: "Resolved",
      primaryAccount: "user17",
      affectedAssets: 2,
      riskScore: 24,
      created: "2 days ago",
    },
    // Add more investigations as needed
  ],
  evidence: [
    {
      id: "EV-001",
      timestamp: "08:42:13",
      source: "Authentication Server",
      type: "Login Event",
      severity: "HIGH",
      confidence: "96%",
      status: "Verified",
    },
    {
      id: "EV-002",
      timestamp: "08:51:09",
      source: "Endpoint-04",
      type: "Process Event",
      severity: "CRITICAL",
      confidence: "91%",
      status: "Verified",
    },
    {
      id: "EV-003",
      timestamp: "09:12:42",
      source: "File Server",
      type: "File Access",
      severity: "HIGH",
      confidence: "88%",
      status: "Under Review",
    },
    // Add more evidence items as needed
  ],
  timelineEvents: [
    {
      timestamp: "08:42",
      event: "Suspicious login detected",
      severity: "HIGH",
      evidenceId: "EV-001",
    },
    {
      timestamp: "08:47",
      event: "Unusual authentication attempt",
      severity: "CRITICAL",
      evidenceId: "EV-002",
    },
    {
      timestamp: "08:51",
      event: "Privilege escalation detected",
      severity: "HIGH",
      evidenceId: "EV-003",
    },
    // Add more timeline events as needed
  ],
  assets: [
    {
      id: "ENDPOINT-04",
      type: "Endpoint",
      risk: "HIGH",
      status: "Compromised",
    },
    {
      id: "APP-SERVER-02",
      type: "Server",
      risk: "MEDIUM",
      status: "Operational",
    },
    {
      id: "DB-SERVER-01",
      type: "Database",
      risk: "CRITICAL",
      status: "Under Review",
    },
    // Add more assets as needed
  ],
  attackNodes: [
    {
      id: "node1",
      name: "Internet",
      type: "External",
      risk: "LOW",
      status: "Observed",
    },
    {
      id: "node2",
      name: "External IP",
      type: "External",
      risk: "MEDIUM",
      status: "Suspected",
    },
    {
      id: "node3",
      name: "Compromised Account",
      type: "Account",
      risk: "HIGH",
      status: "Predicted",
    },
    // Add more attack nodes as needed
  ],
  simulatedPaths: [
    {
      path: "Path A",
      steps: [
        "Compromised Account",
        "Internal Server",
        "Application Server",
        "Database",
      ],
      probability: "64%",
      risk: "HIGH",
      impact: "Potential sensitive-data exposure",
    },
    {
      path: "Path B",
      steps: [
        "Compromised Account",
        "File Server",
        "Sensitive Files",
      ],
      probability: "23%",
      risk: "MEDIUM",
    },
    {
      path: "Path C",
      steps: [
        "Compromised Account",
        "Privileged Account",
        "Domain Controller",
      ],
      probability: "13%",
      risk: "CRITICAL",
    },
    // Add more simulated paths as needed
  ],
  recommendations: [
    {
      action: "Disable compromised account",
      priority: "CRITICAL",
      reason: "Observed authentication anomalies.",
      expectedEffect: "Blocks 3 simulated paths.",
    },
    {
      action: "Isolate Endpoint-04",
      priority: "HIGH",
      expectedEffect: "Reduces lateral movement.",
    },
    {
      action: "Revoke active sessions",
      priority: "HIGH",
      expectedEffect: "Invalidates potentially stolen sessions.",
    },
    // Add more recommendations as needed
  ],
  auditEvents: [
    {
      timestamp: "10:02:14",
      user: "Analyst",
      action: "Viewed Evidence",
      target: "EV-001",
      result: "SUCCESS",
    },
    {
      timestamp: "10:05:21",
      user: "Analyst",
      action: "Ran Simulation",
      target: "SIM-002",
      result: "SUCCESS",
    },
    {
      timestamp: "10:08:44",
      user: "System",
      action: "Unauthorized Action",
      target: "ACT-004",
      result: "BLOCKED",
    },
    // Add more audit events as needed
  ],
  notifications: [
    {
      message: "Critical threat detected",
      timestamp: "10:00:00",
      read: false,
    },
    {
      message: "New evidence added",
      timestamp: "10:05:00",
      read: false,
    },
    {
      message: "Simulation completed",
      timestamp: "10:10:00",
      read: true,
    },
    // Add more notifications as needed
  ],
};

export default mockData;