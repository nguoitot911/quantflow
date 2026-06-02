export interface Asset {
  id: string;
  symbol: string;
  name: string;
  type: AssetType;
  sector?: string;
  exchange: string;
}

export enum AssetType {
  Stock = 'stock',
  Crypto = 'crypto',
  Forex = 'forex',
  Commodity = 'commodity',
}
