export interface Evidence {
    id: string;
    timestamp: string;
    source: string;
    type: string;
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    confidence: number;
    status: 'VERIFIED' | 'UNDER REVIEW' | 'REJECTED';
    description?: string;
    rawEvent?: string;
    supportingEvidence?: string[];
    contradictingEvidence?: string[];
    relatedEvents?: string[];
    analystNotes?: string;
}