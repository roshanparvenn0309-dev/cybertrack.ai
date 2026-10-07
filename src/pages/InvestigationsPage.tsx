import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const InvestigationsPage: React.FC = () => {
    const { investigations } = useAppContext();
    const [searchParams] = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('search') ?? '');
    const [status, setStatus] = useState('ALL');
    const filteredInvestigations = useMemo(() => investigations.filter((investigation) => {
        const matchesQuery = `${investigation.id} ${investigation.primaryAccount} ${investigation.affectedAssets}`.toLowerCase().includes(query.toLowerCase());
        return matchesQuery && (status === 'ALL' || investigation.status === status);
    }), [investigations, query, status]);

    return (
        <div className="dashboard-page">
            <section className="dashboard-heading">
                <div><p className="section-kicker"><span className="kicker-line" /> CASE MANAGEMENT</p><h1>Investigations<span className="heading-period">.</span></h1><p className="dashboard-subtitle">Triage, assign, and track active security incidents.</p></div>
                <span className="queue-count">{filteredInvestigations.length} cases</span>
            </section>
            <section className="surface case-panel">
                <div className="panel-heading case-heading">
                    <div><p className="panel-eyebrow">INVESTIGATION QUEUE</p><h2>All cases</h2></div>
                    <div className="case-toolbar">
                        <label className="case-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search cases" aria-label="Search investigations" /></label>
                        <select className="case-filter" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option value="ALL">All statuses</option><option value="ACTIVE">Active</option><option value="MONITORING">Monitoring</option><option value="RESOLVED">Resolved</option></select>
                    </div>
                </div>
                <div className="case-table-wrap"><table className="case-table"><thead><tr><th>CASE</th><th>PRIMARY ACCOUNT</th><th>SEVERITY</th><th>STATUS</th><th>ASSETS</th><th>RISK</th><th>CREATED</th><th /></tr></thead><tbody>
                    {filteredInvestigations.map((investigation) => <tr key={investigation.id}><td><Link className="case-id" to={`/investigations/${investigation.id}`}>{investigation.id}</Link></td><td className="case-title">{investigation.primaryAccount}</td><td><span className={`severity-badge ${investigation.severity.toLowerCase()}`}><span />{investigation.severity}</span></td><td>{investigation.status}</td><td>{Array.isArray(investigation.affectedAssets) ? investigation.affectedAssets.join(', ') : investigation.affectedAssets}</td><td>{investigation.riskScore}</td><td className="case-time">{investigation.created}</td><td><Link className="row-arrow" to={`/investigations/${investigation.id}`} aria-label={`Open ${investigation.id}`}><ArrowUpRight size={15} /></Link></td></tr>)}
                    {filteredInvestigations.length === 0 && <tr><td colSpan={8} className="empty-cases">No investigations match these filters.</td></tr>}
                </tbody></table></div>
            </section>
        </div>
    );
};

export default InvestigationsPage;