import type { Asset } from '@quantflow/shared';

interface Props {
  assets: Asset[];
}

export default function AssetTable({ assets }: Props) {
  return <div>Asset Table ({assets.length} rows)</div>;
}
