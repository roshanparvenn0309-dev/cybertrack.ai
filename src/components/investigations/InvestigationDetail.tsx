import React from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Investigation } from '../../types/investigation';
import EvidenceTable from './EvidenceTable';
import TimelineView from './TimelineView';

const InvestigationDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { investigations } = useAppContext();
    const investigation: Investigation | undefined = investigations.find(inv => inv.id === id);

    if (!investigation) {
        return <div className="text-white">Investigation not found.</div>;
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white">Digital Crime Scene Reconstruction</h1>
            <div className="mt-4 bg-gray-800 p-4 rounded-lg">
                <h2 className="text-xl text-white">Investigation ID: {investigation.id}</h2>
                <p className="text-gray-400">Severity: {investigation.severity}</p>
                <p className="text-gray-400">Status: {investigation.status}</p>
                <p className="text-gray-400">Risk Score: {investigation.riskScore}</p>
                <p className="text-gray-400">Started: {investigation.started}</p>
                <p className="text-gray-400">Affected Assets: {investigation.affectedAssets.join(', ')}</p>
            </div>

            <h3 className="mt-6 text-xl text-white">Incident Summary</h3>
            <p className="text-gray-400">
                {investigation.summary}
            </p>

            <h3 className="mt-6 text-xl text-white">Evidence</h3>
            <EvidenceTable investigationId={investigation.id} />

            <h3 className="mt-6 text-xl text-white">Timeline</h3>
            <TimelineView investigationId={investigation.id} />
        </div>
    );
};

export default InvestigationDetail;