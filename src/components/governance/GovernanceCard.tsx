import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface GovernanceCardProps {
    title: string;
    description: string;
    status: 'ALLOWED' | 'RESTRICTED';
    budget: { used: number; total: number };
    unauthorizedActions: number;
    malformedResults: number;
    duplicateActions: number;
}

const GovernanceCard: React.FC<GovernanceCardProps> = ({
    title,
    description,
    status,
    budget,
    unauthorizedActions,
    malformedResults,
    duplicateActions,
}) => {
    return (
        <Card className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="text-gray-400">{description}</p>
            <Badge status={status} />
            <div className="mt-2">
                <p className="text-gray-300">
                    Tool Call Budget: {budget.used} / {budget.total}
                </p>
                <p className="text-gray-300">Unauthorized Actions: {unauthorizedActions}</p>
                <p className="text-gray-300">Malformed Results: {malformedResults}</p>
                <p className="text-gray-300">Duplicate Actions: {duplicateActions}</p>
            </div>
        </Card>
    );
};

export default GovernanceCard;