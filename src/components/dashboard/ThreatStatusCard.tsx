import React from 'react';
import { RiskRing } from '../ui/RiskRing';

interface ThreatStatusCardProps {
    riskScore: number;
    attackStatus: string;
    affectedAssets: number;
    compromisedAccounts: number;
    suspiciousIndicators: number;
}

const ThreatStatusCard: React.FC<ThreatStatusCardProps> = ({
    riskScore,
    attackStatus,
    affectedAssets,
    compromisedAccounts,
    suspiciousIndicators,
}) => {
    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-white">CURRENT THREAT</h2>
            <div className="flex items-center justify-between mt-2">
                <RiskRing score={riskScore} />
                <div className="text-white">
                    <h3 className="text-lg">{attackStatus}</h3>
                    <p>Affected Assets: {affectedAssets}</p>
                    <p>Compromised Accounts: {compromisedAccounts}</p>
                    <p>Suspicious Indicators: {suspiciousIndicators}</p>
                </div>
            </div>
        </div>
    );
};

export default ThreatStatusCard;