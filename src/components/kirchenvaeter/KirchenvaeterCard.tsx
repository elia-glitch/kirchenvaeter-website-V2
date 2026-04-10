import Image from "next/image";
import Link from "next/link";
import type { Kirchenvater } from "@/types";

interface Props {
  kirchenvater: Kirchenvater;
}

export default function KirchenvaeterCard({ kirchenvater: kv }: Props) {
  return (
    <Link
      href={`/kirchenvaeter/${kv.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-parchment-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
    >
      {/* Bild */}
      <div className="relative h-56 bg-parchment-100 overflow-hidden">
        <Image
          src={kv.bild}
          alt={kv.name}
          fill
          className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Epoche-Badge */}
        <span className="absolute top-3 left-3 bg-parchment-900/80 text-parchment-100 text-xs px-2 py-1 rounded-full backdrop-blur-sm">
          {kv.epoche}
        </span>
      </div>

      {/* Inhalt */}
      <div className="p-5">
        <p className="text-parchment-400 text-xs mb-1">{kv.gestorben}</p>
        <h3 className="font-serif text-lg font-semibold text-parchment-900 mb-2 group-hover:text-byzantine-700 transition-colors">
          {kv.name}
        </h3>
        <p className="text-parchment-600 text-sm leading-relaxed line-clamp-3">
          {kv.kurzbeschreibung}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1">
          {kv.kernthemen.slice(0, 2).map((t) => (
            <span
              key={t}
              className="bg-parchment-50 text-parchment-500 text-xs px-2 py-0.5 rounded-full border border-parchment-200"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
