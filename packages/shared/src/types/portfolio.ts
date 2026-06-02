export interface Portfolio {
  id: string;
  userId: string;
  name: string;
  holdings: Holding[];
  totalValue: number;
  pnl: PnL;
}

export interface Holding {
  assetId: string;
  symbol: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  value: number;
  pnl: PnL;
}

export interface PnL {
  absolute: number;
  percentage: number;
}
