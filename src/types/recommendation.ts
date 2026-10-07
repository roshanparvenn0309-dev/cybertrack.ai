export interface Recommendation {
  id?: string;
  title?: string;
  action?: string;
  priority?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  reason?: string;
  expectedEffect?: string;
  confidence?: number;
  selected?: boolean;
}
