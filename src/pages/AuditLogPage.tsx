import React from 'react';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AuditEvent } from '../types/audit';
import { Table } from '../components/ui/Table';

const AuditLogPage: React.FC = () => {
    const { auditEvents } = useContext(AppContext);

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white">Audit Log</h1>
            <p className="text-gray-400">Monitor actions taken within the system.</p>
            <Table<AuditEvent>
                data={auditEvents}
                columns={[
                    { Header: 'Timestamp', accessor: 'timestamp' },
                    { Header: 'User', accessor: 'user' },
                    { Header: 'Action', accessor: 'action' },
                    { Header: 'Target', accessor: 'target' },
                    { Header: 'Result', accessor: 'result' },
                ]}
            />
        </div>
    );
};

export default AuditLogPage;