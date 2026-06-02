interface Props {
  count: number;
}

export default function AlertBadge({ count }: Props) {
  return <div>Alerts: {count}</div>;
}
