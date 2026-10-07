export interface AuditEvent {
    timestamp: string;
    user: string;
    action: string;
    target: string;
    result: 'SUCCESS' | 'BLOCKED' | 'REJECTED' | 'FAILED';
}

export interface AuditLog {
    events: AuditEvent[];
}