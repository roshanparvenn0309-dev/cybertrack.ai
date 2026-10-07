import React from 'react';
import GovernanceCard from '../components/governance/GovernanceCard';
import ResilienceTestPanel from '../components/governance/ResilienceTestPanel';
import EvidenceDisagreement from '../components/governance/EvidenceDisagreement';

const GovernancePage: React.FC = () => {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white">Investigation Governance</h1>
            <p className="text-gray-400 mb-4">Manage and monitor governance-related aspects of investigations.</p>
            <GovernanceCard
                title="Response tool governance"
                description="Guardrails and execution limits for automated response actions."
                status="ALLOWED"
                budget={{ used: 7, total: 20 }}
                unauthorizedActions={1}
                malformedResults={1}
                duplicateActions={0}
            />
            <ResilienceTestPanel />
            <EvidenceDisagreement />
        </div>
    );
};

export default GovernancePage;