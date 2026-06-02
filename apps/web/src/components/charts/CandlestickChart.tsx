import type { Candlestick } from '@quantflow/shared';

interface Props {
  data: Candlestick[];
}

export default function CandlestickChart({ data }: Props) {
  return <div>Candlestick Chart ({data.length} points)</div>;
}
