import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import '../styles/dashboard.css';

const EvidencePage: React.FC = () => {
    const { evidenceItems } = useAppContext();
    const [query, setQuery] = useState('');
    const filteredEvidence = useMemo(() => evidenceItems.filter((item) => `${item.id} ${item.source} ${item.type} ${item.status}`.toLowerCase().includes(query.toLowerCase())), [evidenceItems, query]);

    return (
        <div className="dashboard-page">
            <section className="dashboard-heading"><div><p className="section-kicker"><span className="kicker-line" /> FORENSIC RECORDS</p><h1>Evidence library<span className="heading-period">.</span></h1><p className="dashboard-subtitle">Review and correlate collected evidence across active investigations.</p></div><span className="queue-count">{evidenceItems.length} records</span></section>
            <section className="surface case-panel">
                <div className="panel-heading case-heading"><div><p className="panel-eyebrow">COLLECTED ARTIFACTS</p><h2>Evidence register</h2></div><label className="case-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search evidence" aria-label="Search evidence" /></label></div>
                <div className="case-table-wrap"><table className="case-table"><thead><tr><th>ARTIFACT</th><th>TIME</th><th>SOURCE</th><th>TYPE</th><th>SEVERITY</th><th>CONFIDENCE</th><th>STATUS</th></tr></thead><tbody>
                    {filteredEvidence.map((item) => <tr key={item.id}><td className="case-id">{item.id}</td><td className="case-time">{item.timestamp}</td><td className="case-title">{item.source}</td><td>{item.type}</td><td><span className={`severity-badge ${item.severity.toLowerCase()}`}><span />{item.severity}</span></td><td>{item.confidence}%</td><td>{item.status}</td></tr>)}
                    {filteredEvidence.length === 0 && <tr><td className="empty-cases" colSpan={7}>No evidence matches “{query}”.</td></tr>}
                </tbody></table></div>
            </section>
        </div>
    );
};

export default EvidencePage;