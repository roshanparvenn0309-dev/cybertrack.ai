export const recommendations = [
  {
    id: 1,
    action: "Disable compromised account",
    priority: "CRITICAL",
    reason: "Observed authentication anomalies.",
    expectedEffect: "Blocks 3 simulated paths.",
    confidence: "95%"
  },
  {
    id: 2,
    action: "Isolate Endpoint-04",
    priority: "HIGH",
    reason: "Prevents lateral movement.",
    expectedEffect: "Reduces risk of further compromise.",
    confidence: "90%"
  },
  {
    id: 3,
    action: "Revoke active sessions",
    priority: "HIGH",
    reason: "Invalidates potentially stolen sessions.",
    expectedEffect: "Stops unauthorized access.",
    confidence: "88%"
  },
  {
    id: 4,
    action: "Require MFA",
    priority: "MEDIUM",
    reason: "Enhances security for user accounts.",
    expectedEffect: "Adds an additional layer of protection.",
    confidence: "85%"
  },
  {
    id: 5,
    action: "Block suspicious IP",
    priority: "MEDIUM",
    reason: "Detected unusual activity from this IP.",
    expectedEffect: "Prevents further attacks from this source.",
    confidence: "80%"
  }
];