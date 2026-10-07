const assets = [
    {
        id: 'ENDPOINT-01',
        type: 'Endpoint',
        risk: 'Medium',
        status: 'Safe',
        description: 'Employee workstation in the main office.',
    },
    {
        id: 'ENDPOINT-02',
        type: 'Endpoint',
        risk: 'High',
        status: 'Compromised',
        description: 'Employee workstation showing suspicious activity.',
    },
    {
        id: 'ENDPOINT-03',
        type: 'Endpoint',
        risk: 'Low',
        status: 'Safe',
        description: 'Guest workstation in the lobby.',
    },
    {
        id: 'APP-SERVER-01',
        type: 'Application Server',
        risk: 'Critical',
        status: 'Under Investigation',
        description: 'Main application server hosting critical services.',
    },
    {
        id: 'APP-SERVER-02',
        type: 'Application Server',
        risk: 'Medium',
        status: 'Safe',
        description: 'Secondary application server for load balancing.',
    },
    {
        id: 'DB-SERVER-01',
        type: 'Database Server',
        risk: 'Critical',
        status: 'Compromised',
        description: 'Database server containing sensitive user data.',
    },
    {
        id: 'DB-SERVER-02',
        type: 'Database Server',
        risk: 'Low',
        status: 'Safe',
        description: 'Backup database server with no recent activity.',
    },
    {
        id: 'SWITCH-01',
        type: 'Network Switch',
        risk: 'Low',
        status: 'Safe',
        description: 'Core network switch in the data center.',
    },
    {
        id: 'ROUTER-01',
        type: 'Router',
        risk: 'Medium',
        status: 'Under Review',
        description: 'Main router connecting to the internet.',
    },
    {
        id: 'FIREWALL-01',
        type: 'Firewall',
        risk: 'High',
        status: 'Compromised',
        description: 'Firewall showing unusual traffic patterns.',
    },
];

export default assets;