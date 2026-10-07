import React from 'react';

interface BadgeProps {
    label: string;
    status: 'critical' | 'warning' | 'safe' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({ label, status }) => {
    const getStatusStyles = () => {
        switch (status) {
            case 'critical':
                return 'bg-red-600 text-white';
            case 'warning':
                return 'bg-orange-500 text-white';
            case 'safe':
                return 'bg-green-500 text-white';
            case 'info':
                return 'bg-blue-500 text-white';
            default:
                return '';
        }
    };

    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusStyles()}`}>
            {label}
        </span>
    );
};

export default Badge;