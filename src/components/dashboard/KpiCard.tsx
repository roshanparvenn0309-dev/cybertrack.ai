import React from 'react';

interface KpiCardProps {
    icon: React.ReactNode;
    number: number;
    label: string;
    trend: 'up' | 'down' | 'neutral';
    status: 'critical' | 'warning' | 'safe';
}

const KpiCard: React.FC<KpiCardProps> = ({ icon, number, label, trend, status }) => {
    const getStatusColor = () => {
        switch (status) {
            case 'critical':
                return 'text-red-500';
            case 'warning':
                return 'text-orange-500';
            case 'safe':
                return 'text-green-500';
            default:
                return '';
        }
    };

    const getTrendIcon = () => {
        switch (trend) {
            case 'up':
                return '↑';
            case 'down':
                return '↓';
            case 'neutral':
                return '→';
            default:
                return '';
        }
    };

    return (
        <div className={`bg-gray-800 p-4 rounded-lg shadow-md flex items-center`}>
            <div className={`text-3xl ${getStatusColor()}`}>
                {icon}
            </div>
            <div className="ml-4">
                <h2 className={`text-xl font-semibold ${getStatusColor()}`}>{number}</h2>
                <p className="text-gray-400">{label}</p>
                <p className={`text-sm ${getStatusColor()}`}>{getTrendIcon()} Trend</p>
            </div>
        </div>
    );
};

export default KpiCard;