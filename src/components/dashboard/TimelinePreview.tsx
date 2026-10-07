import React from 'react';
import { useMockData } from '../../context/mockData';

const TimelinePreview: React.FC = () => {
    const { timelineEvents } = useMockData();

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-white text-lg font-semibold mb-4">Attack Timeline Preview</h2>
            <div className="space-y-3">
                {timelineEvents.map((event, index) => (
                    <div key={`${event.id ?? index}`} className="rounded border border-gray-700 bg-gray-900 p-3">
                        <div className="flex justify-between text-sm text-gray-300">
                            <span>{event.timestamp}</span>
                            <span className="text-blue-400">{event.severity}</span>
                        </div>
                        <div className="mt-2 text-white">{event.event}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TimelinePreview;