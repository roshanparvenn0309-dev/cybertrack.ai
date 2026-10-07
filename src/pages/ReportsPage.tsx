import React from 'react';
import { ReportCard } from '../components/recommendations/RecommendationCard';

const ReportsPage: React.FC = () => {
    const reports = [
        {
            id: 'RPT-101',
            title: 'Initial Threat Assessment',
            summary: 'Detected suspicious authentication behavior and compromised account patterns.',
            status: 'Published',
            severity: 'CRITICAL',
            createdAt: 'Today',
        },
        {
            id: 'RPT-102',
            title: 'Containment Summary',
            summary: 'Endpoint isolation and credential resets were recommended and partially executed.',
            status: 'Draft',
            severity: 'HIGH',
            createdAt: 'Yesterday',
        },
    ];

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white">Investigation Reports</h1>
            <div className="mt-4 grid grid-cols-1 gap-4">
                {reports.length > 0 ? (
                    reports.map(report => (
                        <ReportCard key={report.id} report={report} />
                    ))
                ) : (
                    <p className="text-gray-400">No reports available.</p>
                )}
            </div>
        </div>
    );
};

export default ReportsPage;