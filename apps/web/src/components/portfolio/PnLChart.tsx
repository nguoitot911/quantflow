interface Props {
  data: { date: string; pnl: number }[];
}

export default function PnLChart({ data }: Props) {
  return <div>PnL Chart ({data.length} points)</div>;
}
