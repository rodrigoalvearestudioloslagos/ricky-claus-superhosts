import Image from "next/image";
import Link from "next/link";
import type { Department } from "@/types/department";
import { formatCLP } from "@/lib/utils";
import { StarIcon, MapPinIcon, UsersIcon, BedIcon, BathIcon } from "@/components/ui/icons";

export default function DepartmentCard({ department }: { department: Department }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-card transition hover:shadow-card-hover">
      <Link href={`/departamentos/${department.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={department.images[0]}
            alt={department.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink-900 shadow-sm">
            {department.neighborhood}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/departamentos/${department.slug}`}>
            <h3 className="font-semibold leading-snug text-ink-900 transition group-hover:text-brand-600">
              {department.name}
            </h3>
          </Link>
          <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-ink-900">
            <StarIcon className="h-4 w-4 text-amber-400" />
            {department.rating.toFixed(2)}
          </span>
        </div>

        <p className="mt-1.5 flex items-center gap-1 text-sm text-ink-500">
          <MapPinIcon className="h-4 w-4" /> {department.location}
        </p>

        <div className="mt-3 flex flex-wrap gap-3 text-xs text-ink-700">
          <span className="flex items-center gap-1"><UsersIcon className="h-4 w-4 text-ink-500" /> {department.capacity} huéspedes</span>
          <span className="flex items-center gap-1"><BedIcon className="h-4 w-4 text-ink-500" /> {department.bedrooms} dorm.</span>
          <span className="flex items-center gap-1"><BathIcon className="h-4 w-4 text-ink-500" /> {department.bathrooms} baño{department.bathrooms > 1 ? "s" : ""}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {department.highlights.slice(0, 3).map((h) => (
            <span key={h} className="chip">{h}</span>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-gray-100 pt-4">
          <p className="text-ink-900">
            <span className="text-lg font-bold">{formatCLP(department.pricePerNight)}</span>
            <span className="text-sm text-ink-500"> / noche</span>
          </p>
          <Link href={`/departamentos/${department.slug}`} className="btn-secondary px-4 py-2 text-sm">
            Ver detalles
          </Link>
        </div>
      </div>
    </article>
  );
}
