import React from 'react';

interface NotificationItemProps {
    title: string;
    message: string;
    timestamp: string;
    severity: 'info' | 'warning' | 'error';
    onClick: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ title, message, timestamp, severity, onClick }) => {
    const getSeverityClass = () => {
        switch (severity) {
            case 'info':
                return 'bg-blue-500 text-white';
            case 'warning':
                return 'bg-orange-500 text-white';
            case 'error':
                return 'bg-red-500 text-white';
            default:
                return '';
        }
    };

    return (
        <div className={`flex items-start p-4 rounded-lg cursor-pointer ${getSeverityClass()}`} onClick={onClick}>
            <div className="flex-1">
                <h4 className="font-semibold">{title}</h4>
                <p className="text-sm">{message}</p>
                <span className="text-xs text-gray-400">{timestamp}</span>
            </div>
        </div>
    );
};

export default NotificationItem;