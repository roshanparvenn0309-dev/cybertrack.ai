import React from 'react';
import { TimelineEvent } from '../../types/timeline';
import { mockTimelineData } from '../../context/mockData';
import TimelineItem from './TimelineItem';

const TimelineView: React.FC<{ investigationId?: string }> = ({ investigationId }) => {
    const timelineData: TimelineEvent[] = mockTimelineData[investigationId ?? 'default'] ?? mockTimelineData.default ?? [];

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold text-white">Investigation Timeline</h2>
            <div className="mt-4">
                {timelineData.length === 0 ? (
                    <p className="text-gray-400">No timeline events available for this investigation.</p>
                ) : (
                    <ul className="space-y-4">
                        {timelineData.map((event) => (
                            <TimelineItem key={event.timestamp} event={event} />
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default TimelineView;