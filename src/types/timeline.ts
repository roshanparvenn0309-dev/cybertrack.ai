export interface TimelineEvent {
    id?: string;
    timestamp: string;
    eventType?: string;
    description?: string;
    source?: string;
    evidenceId?: string;
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    event?: string;
}