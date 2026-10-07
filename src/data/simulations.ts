export const simulations = [
  {
    id: 'SIM-001',
    description: 'Simulated attack path from compromised account to sensitive files.',
    paths: [
      {
        path: 'Compromised Account → Internal Server → Application Server → Database',
        probability: 64,
        risk: 'HIGH',
        impact: 'Potential sensitive-data exposure',
      },
      {
        path: 'Compromised Account → File Server → Sensitive Files',
        probability: 23,
        risk: 'MEDIUM',
        impact: 'Possible data leakage',
      },
      {
        path: 'Compromised Account → Privileged Account → Domain Controller',
        probability: 13,
        risk: 'CRITICAL',
        impact: 'Severe security breach',
      },
    ],
  },
  {
    id: 'SIM-002',
    description: 'Simulated lateral movement from an endpoint to the internal network.',
    paths: [
      {
        path: 'Compromised Endpoint → Internal Network → Application Server',
        probability: 50,
        risk: 'MEDIUM',
        impact: 'Access to internal applications',
      },
      {
        path: 'Compromised Endpoint → Authentication Server',
        probability: 30,
        risk: 'HIGH',
        impact: 'Risk of credential theft',
      },
    ],
  },
  {
    id: 'SIM-003',
    description: 'Simulated phishing attack leading to account compromise.',
    paths: [
      {
        path: 'Phishing Email → Compromised Account → Internal Resources',
        probability: 75,
        risk: 'HIGH',
        impact: 'Access to sensitive information',
      },
    ],
  },
];