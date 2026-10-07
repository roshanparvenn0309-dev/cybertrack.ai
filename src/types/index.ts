export * from './audit';
export * from './evidence';
export * from './investigation';
export * from './simulation';
export * from './timeline';

export interface Notification {
  id?: string;
  title?: string;
  message: string;
  type?: 'info' | 'warning' | 'critical' | 'success';
  timestamp?: string;
}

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

export interface Asset {
  id?: string;
  name?: string;
  type?: string;
  risk?: string;
}

export interface AttackNode {
  id?: string;
  name?: string;
  type?: string;
  risk?: string;
  status?: string;
}

export interface UIComponent {
    id: string;
    label: string;
    status: 'OBSERVED' | 'INFERRED' | 'PREDICTED' | 'RECOMMENDED' | 'BLOCKED' | 'SIMULATED';
}