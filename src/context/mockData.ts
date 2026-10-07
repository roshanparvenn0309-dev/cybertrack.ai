export const mockData = {
  investigations: [
    {
      id: 'INC-2026-1042',
      severity: 'CRITICAL',
      status: 'Active',
      primaryAccount: 'employee01',
      affectedAssets: 8,
      riskScore: 72,
      created: 'Today',
    },
    {
      id: 'INC-2026-1038',
      severity: 'HIGH',
      status: 'Monitoring',
      primaryAccount: 'admin02',
      affectedAssets: 4,
      riskScore: 61,
      created: 'Yesterday',
    },
    {
      id: 'INC-2026-1031',
      severity: 'MEDIUM',
      status: 'Resolved',
      primaryAccount: 'user17',
      affectedAssets: 2,
      riskScore: 24,
      created: '2 days ago',
    },
  ],
  evidence: [
    {
      id: 'EV-001',
      timestamp: '08:42:13',
      source: 'Authentication Server',
      type: 'Login Event',
      severity: 'HIGH',
      confidence: '96%',
      status: 'Verified',
    },
    {
      id: 'EV-002',
      timestamp: '08:51:09',
      source: 'Endpoint-04',
      type: 'Process Event',
      severity: 'CRITICAL',
      confidence: '91%',
      status: 'Verified',
    },
    {
      id: 'EV-003',
      timestamp: '09:12:42',
      source: 'File Server',
      type: 'File Access',
      severity: 'HIGH',
      confidence: '88%',
      status: 'Under Review',
    },
  ],
  timelineEvents: [
    {
      id: 'EV-001',
      timestamp: '08:42',
      event: 'Suspicious login detected',
      severity: 'HIGH',
      evidenceId: 'EV-001',
    },
    {
      id: 'EV-002',
      timestamp: '08:47',
      event: 'Unusual authentication attempt',
      severity: 'CRITICAL',
      evidenceId: 'EV-002',
    },
    {
      id: 'EV-003',
      timestamp: '08:51',
      event: 'Privilege escalation detected',
      severity: 'HIGH',
      evidenceId: 'EV-003',
    },
  ],
  assets: ['ENDPOINT-04', 'APP-SERVER-02', 'DB-SERVER-01'],
  attackNodes: [
    { name: 'Internet', type: 'External', risk: 'LOW', status: 'OBSERVED' },
    { name: 'External IP', type: 'External', risk: 'MEDIUM', status: 'SUSPECTED' },
    { name: 'Compromised Account', type: 'Account', risk: 'HIGH', status: 'PREDICTED' },
  ],
  simulatedPaths: [
    {
      path: 'Compromised Account → Internal Server → Application Server → Database',
      probability: '64%',
      risk: 'HIGH',
      impact: 'Potential sensitive-data exposure',
    },
    {
      path: 'Compromised Account → File Server → Sensitive Files',
      probability: '23%',
      risk: 'MEDIUM',
      impact: 'Data exposure risk',
    },
    {
      path: 'Compromised Account → Privileged Account → Domain Controller',
      probability: '13%',
      risk: 'CRITICAL',
      impact: 'Severe data breach risk',
    },
  ],
  recommendations: [
    {
      id: 'rec-1',
      action: 'Disable compromised account',
      priority: 'CRITICAL',
      reason: 'Observed authentication anomalies.',
      expectedEffect: 'Blocks 3 simulated paths.',
    },
    {
      id: 'rec-2',
      action: 'Isolate Endpoint-04',
      priority: 'HIGH',
      expectedEffect: 'Reduces lateral movement.',
    },
    {
      id: 'rec-3',
      action: 'Revoke active sessions',
      priority: 'HIGH',
      expectedEffect: 'Invalidates potentially stolen sessions.',
    },
  ],
  auditEvents: [
    {
      timestamp: '10:02:14',
      user: 'Analyst',
      action: 'Viewed Evidence',
      target: 'EV-001',
      result: 'SUCCESS',
    },
    {
      timestamp: '10:05:21',
      user: 'Analyst',
      action: 'Ran Simulation',
      target: 'SIM-002',
      result: 'SUCCESS',
    },
    {
      timestamp: '10:08:44',
      user: 'System',
      action: 'Unauthorized Action',
      target: 'ACT-004',
      result: 'BLOCKED',
    },
  ],
  notifications: ['Critical threat detected', 'New evidence added', 'Simulation completed'],
};

export const recommendationsData = mockData.recommendations;
export const mockTimelineData: Record<string, any[]> = { default: mockData.timelineEvents };

export const useMockData = () => ({
  ...mockData,
  timelineEvents: mockData.timelineEvents,
});

export default mockData;