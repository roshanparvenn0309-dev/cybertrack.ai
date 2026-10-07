import React from 'react';
import { Clock3 } from 'lucide-react';
import { mockData } from '../context/mockData';
import TimelineItem from '../components/investigations/TimelineItem';
import '../styles/dashboard.css';

const timelineEvents = mockData.timelineEvents.map((event) => ({
    ...event,
    id: event.id,
    timestamp: event.timestamp,
    severity: event.severity as 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW',
    eventType: event.event,
}));

const TimelinePage: React.FC = () => (
    <div className="dashboard-page">
        <section className="dashboard-heading"><div><p className="section-kicker"><span className="kicker-line" /> INCIDENT RECONSTRUCTION</p><h1>Attack timeline<span className="heading-period">.</span></h1><p className="dashboard-subtitle">A chronological view of observed activity and correlated evidence.</p></div><span className="queue-count"><Clock3 size={13} /> {timelineEvents.length} events</span></section>
        <section className="surface case-panel"><div className="panel-heading"><div><p className="panel-eyebrow">CORRELATED ACTIVITY</p><h2>Event sequence</h2></div></div><ol className="timeline-event-list">{timelineEvents.map((event) => <TimelineItem key={event.id} event={event} />)}</ol></section>
    </div>
);

export default TimelinePage;