import React from 'react';
import { useAppContext } from '../../context/AppContext';

interface EvidenceTableProps {
    investigationId?: string;
}

const EvidenceTable: React.FC<EvidenceTableProps> = ({ investigationId }) => {
    const { evidenceItems } = useAppContext();

    return (
        <div className="case-table-wrap">
            <table className="case-table">
                <thead><tr><th>ARTIFACT</th><th>TIME</th><th>SOURCE</th><th>TYPE</th><th>SEVERITY</th><th>CONFIDENCE</th><th>STATUS</th></tr></thead>
                <tbody>
                    {evidenceItems.map((evidence) => <tr key={evidence.id} data-investigation={investigationId}><td className="case-id">{evidence.id}</td><td className="case-time">{evidence.timestamp}</td><td className="case-title">{evidence.source}</td><td>{evidence.type}</td><td><span className={`severity-badge ${evidence.severity.toLowerCase()}`}><span />{evidence.severity}</span></td><td>{evidence.confidence}%</td><td>{evidence.status}</td></tr>)}
                    {evidenceItems.length === 0 && <tr><td className="empty-cases" colSpan={7}>No evidence has been collected.</td></tr>}
                </tbody>
            </table>
        </div>
    );
};

export default EvidenceTable;