import React from 'react';
import { TimelineEvent } from '../../types/timeline';

interface TimelineItemProps {
  event: TimelineEvent;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ event }) => {
  return (
    <li className="timeline-event-item">
      <div className="flex items-center justify-between">
        <span className="timeline-event-title">{event.eventType || event.event || 'Timeline event'}</span>
        <span className="timeline-event-severity">{event.severity}</span>
      </div>
      <p className="timeline-event-description">{event.description || event.event || 'No description available.'}</p>
      <p className="timeline-event-time">{event.timestamp}</p>
    </li>
  );
};

export default TimelineItem;
