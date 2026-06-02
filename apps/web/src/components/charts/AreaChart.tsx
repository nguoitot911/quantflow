interface Props {
  data: { timestamp: string; value: number }[];
}

export default function AreaChart({ data }: Props) {
  return <div>Area Chart ({data.length} points)</div>;
}
