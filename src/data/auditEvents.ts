export const auditEvents = [
  {
    timestamp: "10:02:14",
    user: "Analyst",
    action: "Viewed Evidence",
    target: "EV-001",
    result: "SUCCESS"
  },
  {
    timestamp: "10:05:21",
    user: "Analyst",
    action: "Ran Simulation",
    target: "SIM-002",
    result: "SUCCESS"
  },
  {
    timestamp: "10:08:44",
    user: "System",
    action: "Unauthorized Action",
    target: "ACT-004",
    result: "BLOCKED"
  },
  {
    timestamp: "10:10:12",
    user: "System",
    action: "Malformed Tool Result",
    target: "TOOL-03",
    result: "REJECTED"
  },
  {
    timestamp: "10:12:30",
    user: "Analyst",
    action: "Generated Report",
    target: "REP-001",
    result: "SUCCESS"
  },
  {
    timestamp: "10:15:45",
    user: "Analyst",
    action: "Reviewed Investigation",
    target: "INC-2026-1042",
    result: "SUCCESS"
  },
  {
    timestamp: "10:20:00",
    user: "System",
    action: "Session Timeout",
    target: "USER-001",
    result: "SUCCESS"
  },
  {
    timestamp: "10:25:10",
    user: "Analyst",
    action: "Updated Settings",
    target: "SETTINGS-001",
    result: "SUCCESS"
  },
  {
    timestamp: "10:30:15",
    user: "Analyst",
    action: "Deleted Evidence",
    target: "EV-002",
    result: "SUCCESS"
  },
  {
    timestamp: "10:35:20",
    user: "System",
    action: "Data Backup",
    target: "BACKUP-001",
    result: "SUCCESS"
  },
  {
    timestamp: "10:40:25",
    user: "Analyst",
    action: "Logged Out",
    target: "USER-001",
    result: "SUCCESS"
  },
  {
    timestamp: "10:45:30",
    user: "System",
    action: "System Update",
    target: "SYS-001",
    result: "SUCCESS"
  }
];