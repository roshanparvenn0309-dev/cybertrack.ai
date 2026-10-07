import React from 'react';

interface RecommendationCardProps {
    recommendation?: {
        id?: string;
        action?: string;
        title?: string;
        priority?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
        reason?: string;
        expectedEffect?: string;
        confidence?: number;
    };
    title?: string;
    priority?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    reason?: string;
    expectedEffect?: string;
    confidence?: number;
    onSimulateApply?: () => void;
    onReview?: () => void;
    onReject?: () => void;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({
    recommendation,
    title,
    priority,
    reason,
    expectedEffect,
    confidence,
    onSimulateApply,
    onReview,
    onReject,
}) => {
    const effectiveTitle = recommendation?.title ?? recommendation?.action ?? title ?? 'Recommended action';
    const effectivePriority = recommendation?.priority ?? priority ?? 'MEDIUM';
    const effectiveReason = recommendation?.reason ?? reason ?? 'No reason provided.';
    const effectiveExpectedEffect = recommendation?.expectedEffect ?? expectedEffect ?? 'No effect described.';
    const effectiveConfidence = recommendation?.confidence ?? confidence ?? 0;

    const priorityColors = {
        CRITICAL: 'text-red-600',
        HIGH: 'text-orange-500',
        MEDIUM: 'text-yellow-500',
        LOW: 'text-green-500',
    };

    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-md">
            <h3 className={`text-lg font-semibold ${priorityColors[effectivePriority]}`}>{effectiveTitle}</h3>
            <p className="text-gray-400">Priority: {effectivePriority}</p>
            <p className="text-gray-300">Reason: {effectiveReason}</p>
            <p className="text-gray-300">Expected Effect: {effectiveExpectedEffect}</p>
            <p className="text-gray-300">Confidence: {effectiveConfidence}%</p>
            <div className="mt-4 flex space-x-2">
                <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700" onClick={onSimulateApply ?? (() => undefined)}>Simulate Apply</button>
                <button className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700" onClick={onReview ?? (() => undefined)}>Review</button>
                <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700" onClick={onReject ?? (() => undefined)}>Reject</button>
            </div>
        </div>
    );
};

export const DefenseCard: React.FC<{ action: string; onSelect: () => void; selected: boolean }> = ({ action, onSelect, selected }) => (
    <button onClick={onSelect} className={`p-3 rounded border ${selected ? 'border-blue-500 bg-blue-900/30' : 'border-gray-700 bg-gray-800'} text-left text-white`}>
        {action}
    </button>
);

export const ReportCard: React.FC<{ report: { id?: string; title?: string; summary?: string; status?: string; createdAt?: string; severity?: string } }> = ({ report }) => (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 text-white">
        <h3 className="text-lg font-semibold">{report.title ?? report.id ?? 'Report'}</h3>
        <p className="text-gray-400">{report.summary ?? 'No summary available.'}</p>
        <div className="mt-2 flex gap-3 text-sm text-gray-300">
            <span>Status: {report.status ?? 'Unknown'}</span>
            <span>Severity: {report.severity ?? 'Unknown'}</span>
            <span>{report.createdAt ?? 'Unknown date'}</span>
        </div>
    </div>
);

export default RecommendationCard;