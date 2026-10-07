import React from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import EvidenceTable from '../components/investigations/EvidenceTable';
import TimelineView from '../components/investigations/TimelineView';
import '../styles/dashboard.css';

const InvestigationDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { investigations } = useAppContext();
    const investigation = investigations.find(inv => inv.id === id);

    if (!investigation) {
        return <div className="text-white">Investigation not found.</div>;
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white">Digital Crime Scene Reconstruction</h1>
            <div className="detail-summary-grid">
                <div><span>Case ID</span><strong>{investigation.id}</strong></div>
                <div><span>Severity</span><strong>{investigation.severity}</strong></div>
                <div><span>Status</span><strong>{investigation.status}</strong></div>
                <div><span>Risk score</span><strong>{investigation.riskScore} / 100</strong></div>
                <div><span>Primary account</span><strong>{investigation.primaryAccount}</strong></div>
                <div><span>Affected assets</span><strong>{Array.isArray(investigation.affectedAssets) ? investigation.affectedAssets.join(', ') : investigation.affectedAssets}</strong></div>
            </div>

            <section className="surface detail-section"><div className="panel-heading"><div><p className="panel-eyebrow">CASE OVERVIEW</p><h2>Incident summary</h2></div></div><p className="detail-summary-copy">{investigation.summary}</p></section>

            <section className="surface detail-section"><div className="panel-heading"><div><p className="panel-eyebrow">FORENSIC RECORDS</p><h2>Related evidence</h2></div></div><EvidenceTable investigationId={investigation.id} /></section>

            <section className="surface detail-section"><div className="panel-heading"><div><p className="panel-eyebrow">EVENT SEQUENCE</p><h2>Investigation timeline</h2></div></div><TimelineView investigationId={investigation.id} /></section>
        </div>
    );
};

export default InvestigationDetailPage;