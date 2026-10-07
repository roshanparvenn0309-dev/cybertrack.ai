import React from 'react';
import { useParams } from 'react-router-dom';
import AttackGraph from '../components/attack/AttackGraph';
import NodeDetailsPanel from '../components/attack/NodeDetailsPanel';
import { useAppContext } from '../context/AppContext';
import '../styles/dashboard.css';

const AttackGraphPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { investigations, selectedInvestigation, setSelectedInvestigation } = useAppContext();
    const investigation = investigations.find(inv => inv.id === id);

    React.useEffect(() => {
        const nextInvestigation = investigation ?? selectedInvestigation ?? investigations[0] ?? null;
        if (nextInvestigation && nextInvestigation !== selectedInvestigation) {
            setSelectedInvestigation(nextInvestigation);
        }
    }, [investigation, investigations, selectedInvestigation, setSelectedInvestigation]);

    return (
        <div className="flex flex-col h-full">
            <h1 className="text-2xl font-bold text-white mb-4">Attack Graph for {(investigation ?? selectedInvestigation)?.id ?? 'active investigation'}</h1>
            <div className="attack-graph-layout">
                <AttackGraph investigationId={id} />
                <NodeDetailsPanel nodeData={null} onClose={() => undefined} />
            </div>
        </div>
    );
};

export default AttackGraphPage;