import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../ui/Card';
import { StatusPill } from '../ui/StatusPill';

interface ActiveInvestigationCardProps {
    investigationId: string;
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    status: 'ACTIVE' | 'MONITORING' | 'RESOLVED';
    primaryAccount: string;
    affectedAsset: string;
    started: string;
}

const ActiveInvestigationCard: React.FC<ActiveInvestigationCardProps> = ({
    investigationId,
    severity,
    status,
    primaryAccount,
    affectedAsset,
    started,
}) => {
    return (
        <Card className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold text-white">Investigation: {investigationId}</h3>
            <StatusPill status={severity} />
            <p className="text-gray-400">Status: {status}</p>
            <p className="text-gray-400">Primary Account: {primaryAccount}</p>
            <p className="text-gray-400">Affected Asset: {affectedAsset}</p>
            <p className="text-gray-400">Started: {started}</p>
            <Link to={`/investigations/${investigationId}`} className="mt-4 inline-block text-blue-500 hover:underline">
                VIEW INVESTIGATION
            </Link>
        </Card>
    );
};

export default ActiveInvestigationCard;