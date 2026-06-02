import { useQuery } from '@tanstack/react-query';
import type { MarketData } from '@quantflow/shared';

export function useMarketData(symbol: string) {
  return useQuery<MarketData>({
    queryKey: ['market', symbol],
    queryFn: async () => {
      const res = await fetch(`/api/market/${symbol}`);
      return res.json();
    },
  });
}
