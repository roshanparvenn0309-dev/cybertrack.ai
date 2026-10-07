import React from 'react';

interface StatusPillProps {
    status: 'observed' | 'inferred' | 'predicted' | 'recommended' | 'blocked' | 'simulated';
}

const statusStyles: Record<string, string> = {
    observed: 'bg-gray-600 text-white',
    inferred: 'bg-blue-600 text-white',
    predicted: 'bg-purple-600 text-white',
    recommended: 'bg-green-600 text-white',
    blocked: 'bg-red-600 text-white',
    simulated: 'bg-orange-600 text-white',
};

export const StatusPill: React.FC<StatusPillProps> = ({ status }) => {
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusStyles[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
    );
};

export default StatusPill;