import type { Kirchenvater } from "@/types";
import KirchenvaeterCard from "./KirchenvaeterCard";

interface Props {
  kirchenvaeter: Kirchenvater[];
}

export default function KirchenvaeterGrid({ kirchenvaeter }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {kirchenvaeter.map((kv) => (
        <KirchenvaeterCard key={kv.id} kirchenvater={kv} />
      ))}
    </div>
  );
}
