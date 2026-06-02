export type WsEventType = 'price' | 'alert' | 'trade' | 'heartbeat';

export interface WsMessage {
  type: WsEventType;
  data: unknown;
  timestamp: string;
}

export interface PriceUpdate {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  timestamp: string;
}
