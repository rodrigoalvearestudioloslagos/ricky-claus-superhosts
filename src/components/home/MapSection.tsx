"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { departments } from "@/data/departments";
import { parseFilters, applyFilters } from "@/lib/filters";
import LocationMap from "@/components/map/LocationMap";

const SANTIAGO_CENTER: [number, number] = [-33.43, -70.62];

export default function MapSection() {
  const params = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);
  const results = useMemo(() => applyFilters(departments, filters), [filters]);

  // Reutiliza el mismo filtrado que la grilla: el mapa muestra solo lo filtrado
  const markers = useMemo(
    () =>
      results.map((d) => ({
        lat: d.coordinates.lat,
        lng: d.coordinates.lng,
        title: d.name,
        subtitle: `${d.neighborhood}, ${d.commune}`,
        price: d.pricePerNight,
        slug: d.slug,
      })),
    [results],
  );

  return (
    <section id="mapa" className="section">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Ubicaciones en Santiago</h2>
          <p className="mt-3 text-ink-500">
            {results.length > 0
              ? `Explora en el mapa ${results.length === 1 ? "el alojamiento" : `los ${results.length} alojamientos`} según tus filtros.`
              : "Ajusta los filtros para ver alojamientos en el mapa."}
          </p>
        </div>

        <div className="mt-10">
          {results.length > 0 ? (
            <LocationMap markers={markers} center={SANTIAGO_CENTER} zoom={12} height={460} />
          ) : (
            <div
              className="grid place-items-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 text-center"
              style={{ height: 460 }}
            >
              <div>
                <p className="text-lg font-semibold text-ink-900">
                  No hay alojamientos para mostrar en el mapa.
                </p>
                <p className="mt-2 text-ink-500">Prueba ajustando tu búsqueda.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
