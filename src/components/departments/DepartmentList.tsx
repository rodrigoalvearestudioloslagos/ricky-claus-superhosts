"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { departments } from "@/data/departments";
import DepartmentCard from "@/components/departments/DepartmentCard";
import FilterBar from "@/components/filters/FilterBar";
import {
  parseFilters,
  applyFilters,
  applyFiltersToSearchParams,
  parseSort,
  applySort,
  SORT_OPTIONS,
  DEFAULT_SORT,
  EMPTY_FILTERS,
  type Filters,
  type SortKey,
} from "@/lib/filters";
import { formatDateCL } from "@/lib/utils";

export default function DepartmentList() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const filters = useMemo(() => parseFilters(params), [params]);
  const sort = useMemo(() => parseSort(params), [params]);
  // Primero se filtra, luego se ordena
  const results = useMemo(
    () => applySort(applyFilters(departments, filters), sort),
    [filters, sort],
  );

  const checkin = params.get("checkin") ?? "";
  const checkout = params.get("checkout") ?? "";

  function setFilters(next: Filters) {
    const sp = new URLSearchParams(params.toString());
    applyFiltersToSearchParams(sp, next);
    const qs = sp.toString();
    // replace (sin scroll) para no llenar el historial ni saltar de sección
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function setSort(next: SortKey) {
    const sp = new URLSearchParams(params.toString());
    if (next === DEFAULT_SORT) sp.delete("orden");
    else sp.set("orden", next);
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <div>
      {/* Fechas elegidas en el buscador del inicio (informativo) */}
      {checkin && checkout && (
        <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl bg-brand-50 px-5 py-3 text-sm text-ink-700">
          <span className="font-semibold text-brand-700">Fechas:</span>
          <span>
            {formatDateCL(checkin)} → {formatDateCL(checkout)}
          </span>
        </div>
      )}

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onClear={() => setFilters(EMPTY_FILTERS)}
      />

      <div className="mt-8">
        {/* Total de resultados + selector de ordenamiento */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-ink-900">
            {results.length}{" "}
            {results.length === 1 ? "alojamiento encontrado" : "alojamientos encontrados"}
          </p>
          {results.length > 0 && (
            <label className="flex items-center gap-2 text-sm text-ink-500">
              <span className="whitespace-nowrap">Ordenar por</span>
              <select
                className="input w-auto py-2"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {results.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((d) => (
              <DepartmentCard key={d.slug} department={d} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-200 py-16 text-center">
            <p className="text-lg font-semibold text-ink-900">
              No encontramos alojamientos con esos filtros.
            </p>
            <p className="mt-2 text-ink-500">Prueba ajustando tu búsqueda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
