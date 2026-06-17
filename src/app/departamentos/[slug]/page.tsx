import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { departments, getDepartment } from "@/data/departments";
import { formatCLP, formatDateCL } from "@/lib/utils";
import Gallery from "@/components/departments/Gallery";
import BookingForm from "@/components/booking/BookingForm";
import AvailabilityCalendar from "@/components/booking/AvailabilityCalendar";
import LocationMap from "@/components/map/LocationMap";
import {
  StarIcon, MapPinIcon, UsersIcon, BedIcon, BathIcon, CheckIcon, ChevronLeftIcon,
} from "@/components/ui/icons";

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = getDepartment(params.slug);
  if (!d) return { title: "Departamento no encontrado" };
  return {
    title: `${d.name} — ${d.neighborhood}, ${d.commune}`,
    description: d.shortDescription,
  };
}

export default function DepartmentPage({ params }: { params: { slug: string } }) {
  const department = getDepartment(params.slug);
  if (!department) notFound();

  return (
    <div className="container py-8">
      <Link href="/#departamentos" className="mb-5 inline-flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-brand-600">
        <ChevronLeftIcon className="h-4 w-4" /> Volver a los departamentos
      </Link>

      {/* Encabezado */}
      <div className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">{department.name}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-700">
          <span className="flex items-center gap-1 font-medium">
            <StarIcon className="h-4 w-4 text-amber-400" /> {department.rating.toFixed(2)}
            <span className="text-ink-500">· {department.reviewsCount} reseñas</span>
          </span>
          <span className="text-gray-300">·</span>
          <span className="flex items-center gap-1 text-ink-500">
            <MapPinIcon className="h-4 w-4" /> Barrio {department.neighborhood}, {department.commune}
          </span>
        </div>
        {department.highlights.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {department.highlights.map((h) => (
              <span key={h} className="chip">{h}</span>
            ))}
          </div>
        )}
      </div>

      <Gallery images={department.images} name={department.name} />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        {/* Columna principal */}
        <div>
          <div className="flex flex-wrap gap-5 border-b border-gray-100 pb-6 text-sm text-ink-700">
            <span className="flex items-center gap-2"><UsersIcon className="h-5 w-5 text-ink-500" /> {department.capacity} huéspedes</span>
            <span className="flex items-center gap-2"><BedIcon className="h-5 w-5 text-ink-500" /> {department.bedrooms} dormitorio{department.bedrooms > 1 ? "s" : ""} · {department.beds} camas</span>
            <span className="flex items-center gap-2"><BathIcon className="h-5 w-5 text-ink-500" /> {department.bathrooms} baño{department.bathrooms > 1 ? "s" : ""}</span>
          </div>

          {/* Descripción */}
          <section className="border-b border-gray-100 py-6">
            <h2 className="text-lg font-semibold text-ink-900">Sobre este lugar</h2>
            <p className="mt-3 leading-relaxed text-ink-700">{department.description}</p>
          </section>

          {/* Servicios */}
          <section className="border-b border-gray-100 py-6">
            <h2 className="text-lg font-semibold text-ink-900">Lo que ofrece este lugar</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {department.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3 text-ink-700">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </section>

          {/* Calendario */}
          <section className="border-b border-gray-100 py-6">
            <h2 className="text-lg font-semibold text-ink-900">Disponibilidad</h2>
            <p className="mb-4 mt-1 text-sm text-ink-500">Las fechas tachadas ya están reservadas.</p>
            <AvailabilityCalendar bookedRanges={department.bookedRanges} />
          </section>

          {/* Mapa */}
          <section className="border-b border-gray-100 py-6">
            <h2 className="text-lg font-semibold text-ink-900">Ubicación</h2>
            <p className="mb-4 mt-1 flex items-center gap-1 text-sm text-ink-500">
              <MapPinIcon className="h-4 w-4" /> {department.location}
            </p>
            <LocationMap
              markers={[
                {
                  lat: department.coordinates.lat,
                  lng: department.coordinates.lng,
                  title: department.name,
                  subtitle: `${department.neighborhood}, ${department.commune}`,
                },
              ]}
              center={[department.coordinates.lat, department.coordinates.lng]}
              zoom={15}
              height={360}
            />
            <p className="mt-3 text-xs text-ink-500">
              Dirección aproximada: {department.address}. La ubicación exacta se comparte al confirmar la reserva.
            </p>
          </section>

          {/* Reglas */}
          <section className="border-b border-gray-100 py-6">
            <h2 className="text-lg font-semibold text-ink-900">Reglas de la casa</h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {department.rules.map((r) => (
                <li key={r} className="flex items-center gap-2 text-sm text-ink-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> {r}
                </li>
              ))}
            </ul>
          </section>

          {/* Reseñas */}
          <section className="py-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink-900">
              <StarIcon className="h-5 w-5 text-amber-400" /> {department.rating.toFixed(2)} · {department.reviewsCount} reseñas
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {department.reviews.map((r, i) => (
                <figure key={i} className="rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 font-semibold text-brand-700">
                      {r.author.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{r.author}</p>
                      <p className="text-xs text-ink-500">{formatDateCL(r.date)}</p>
                    </div>
                  </div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-ink-700">“{r.comment}”</blockquote>
                </figure>
              ))}
            </div>
          </section>
        </div>

        {/* Columna de reserva (sticky) */}
        <aside className="lg:relative">
          <div className="lg:sticky lg:top-24">
            <Suspense fallback={<div className="h-96 rounded-3xl border border-gray-100" />}>
              <BookingForm department={department} />
            </Suspense>
          </div>
        </aside>
      </div>
    </div>
  );
}
