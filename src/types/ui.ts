export interface CardProps {
  title: string;
  content: string;
  footer?: string;
}

export interface BadgeProps {
  label: string;
  status: 'success' | 'warning' | 'error' | 'info';
}

export interface SearchInputProps {
  placeholder: string;
  onSearch: (query: string) => void;
}

export interface StatusPillProps {
  status: 'observed' | 'inferred' | 'predicted' | 'recommended' | 'blocked' | 'simulated';
}

export interface RiskRingProps {
  riskScore: number;
}