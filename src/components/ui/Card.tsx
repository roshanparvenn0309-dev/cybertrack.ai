import React from 'react';

interface CardProps {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ title, subtitle, children, className, onClick }) => {
    return (
        <div className={`bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-md transition-transform transform hover:scale-105 ${className}`} onClick={onClick}>
            <h3 className="text-white text-lg font-semibold">{title}</h3>
            {subtitle && <p className="text-gray-400 text-sm">{subtitle}</p>}
            <div className="mt-2">{children}</div>
        </div>
    );
};

export default Card;