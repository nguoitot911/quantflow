export type AlertCondition = 'above' | 'below';

export interface Alert {
  id: string;
  userId: string;
  symbol: string;
  condition: AlertCondition;
  threshold: number;
  message: string;
  triggered: boolean;
  createdAt: string;
  triggeredAt?: string;
}
