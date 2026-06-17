"use client";

import FilterChips from "./FilterChips";
import {
  COMMUNES,
  SERVICES,
  PRICE_BOUNDS,
  hasActiveFilters,
  countActiveFilters,
  type Filters,
} from "@/lib/filters";
import { formatCLP } from "@/lib/utils";

function toggle(arr: string[], value: string): string[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

export default function FilterBar({
  filters,
  onChange,
  onClear,
}: {
  filters: Filters;
  onChange: (next: Filters) => void;
  onClear: () => void;
}) {
  const active = hasActiveFilters(filters);
  const activeCount = countActiveFilters(filters);

  const communeOptions = COMMUNES.map((c) => ({ value: c, label: c }));
  const serviceOptions = SERVICES.map((s) => ({ value: s.key, label: s.label }));

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-card sm:p-6">
      <div className="flex flex-col gap-5">
        {/* Comuna */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Comuna</p>
          <FilterChips
            ariaLabel="Filtrar por comuna"
            options={communeOptions}
            selected={filters.communes}
            onToggle={(value) => onChange({ ...filters, communes: toggle(filters.communes, value) })}
          />
        </div>

        {/* Huéspedes · Dormitorios · Precio */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">Huéspedes</span>
            <select
              className="input"
              value={filters.guests ?? ""}
              onChange={(e) => onChange({ ...filters, guests: e.target.value ? Number(e.target.value) : null })}
            >
              <option value="">Cualquiera</option>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n}+ huéspedes
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">Dormitorios</span>
            <select
              className="input"
              value={filters.bedrooms ?? ""}
              onChange={(e) => onChange({ ...filters, bedrooms: e.target.value ? Number(e.target.value) : null })}
            >
              <option value="">Cualquiera</option>
              <option value={1}>1+</option>
              <option value={2}>2+</option>
              <option value={3}>3+</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">Precio mínimo</span>
            <input
              type="number"
              inputMode="numeric"
              min={PRICE_BOUNDS.min}
              step={1000}
              placeholder={formatCLP(PRICE_BOUNDS.min)}
              className="input"
              value={filters.minPrice ?? ""}
              onChange={(e) => onChange({ ...filters, minPrice: e.target.value ? Number(e.target.value) : null })}
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">Precio máximo</span>
            <input
              type="number"
              inputMode="numeric"
              min={PRICE_BOUNDS.min}
              step={1000}
              placeholder={formatCLP(PRICE_BOUNDS.max)}
              className="input"
              value={filters.maxPrice ?? ""}
              onChange={(e) => onChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : null })}
            />
          </label>
        </div>

        {/* Servicios */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Servicios</p>
          <FilterChips
            ariaLabel="Filtrar por servicios"
            options={serviceOptions}
            selected={filters.services}
            onToggle={(value) => onChange({ ...filters, services: toggle(filters.services, value) })}
          />
        </div>

        {/* Limpiar filtros (solo cuando hay filtros activos) */}
        {active && (
          <div className="flex items-center justify-end border-t border-gray-100 pt-4">
            <button type="button" onClick={onClear} className="btn-ghost px-3 py-1.5 text-sm text-brand-600">
              Limpiar filtros ({activeCount})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
