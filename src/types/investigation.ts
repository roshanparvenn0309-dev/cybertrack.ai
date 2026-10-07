export interface Investigation {
    id: string;
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    status: 'ACTIVE' | 'MONITORING' | 'RESOLVED';
    primaryAccount: string;
    affectedAssets: string[] | number;
    riskScore: number;
    created: Date | string;
    started?: Date | string;
    summary?: string;
    timelineEvents?: TimelineEvent[];
}

export interface TimelineEvent {
    id?: string;
    timestamp: Date | string;
    eventType?: string;
    description?: string;
    source?: string;
    evidenceId?: string;
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
}