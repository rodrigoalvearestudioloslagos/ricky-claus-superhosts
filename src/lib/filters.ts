import type { Department } from "@/types/department";
import { departments } from "@/data/departments";

/* -------------------------------------------------------------------------- */
/*  Constantes (fuente de verdad de las opciones de filtro)                   */
/* -------------------------------------------------------------------------- */

export const COMMUNES = ["Providencia", "Las Condes", "Ñuñoa"] as const;

export interface ServiceFilter {
  key: string;
  label: string;
  match: (amenity: string) => boolean;
}

// Servicios principales expuestos como filtro (se comparan contra `amenities`)
export const SERVICES: ServiceFilter[] = [
  { key: "wifi", label: "Wi-Fi", match: (a) => a.toLowerCase().includes("wi-fi") },
  { key: "estacionamiento", label: "Estacionamiento", match: (a) => a.toLowerCase().includes("estacionamiento") },
  { key: "aire", label: "Aire acondicionado", match: (a) => a.toLowerCase().includes("aire") },
  { key: "piscina", label: "Piscina", match: (a) => a.toLowerCase().includes("piscina") },
  { key: "gimnasio", label: "Gimnasio", match: (a) => a.toLowerCase().includes("gimnasio") },
  { key: "lavadora", label: "Lavadora", match: (a) => a.toLowerCase().includes("lavadora") },
];

const SERVICE_KEYS = new Set(SERVICES.map((s) => s.key));

// Rango de precios derivado de los datos reales (para placeholders del filtro)
export const PRICE_BOUNDS = {
  min: Math.min(...departments.map((d) => d.pricePerNight)),
  max: Math.max(...departments.map((d) => d.pricePerNight)),
};

/* -------------------------------------------------------------------------- */
/*  Tipos y estado de filtros                                                 */
/* -------------------------------------------------------------------------- */

export interface Filters {
  communes: string[];
  minPrice: number | null;
  maxPrice: number | null;
  guests: number | null;
  bedrooms: number | null;
  services: string[];
}

export const EMPTY_FILTERS: Filters = {
  communes: [],
  minPrice: null,
  maxPrice: null,
  guests: null,
  bedrooms: null,
  services: [],
};

// Estructura mínima compatible con URLSearchParams y ReadonlyURLSearchParams
interface ReadableParams {
  get(name: string): string | null;
}

/* -------------------------------------------------------------------------- */
/*  Serialización ⇆ URL                                                        */
/* -------------------------------------------------------------------------- */

export function parseFilters(params: ReadableParams): Filters {
  const toNumber = (key: string): number | null => {
    const raw = params.get(key);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isNaN(n) ? null : n;
  };

  const comuna = params.get("comuna");
  const serv = params.get("serv");

  return {
    communes: comuna
      ? comuna.split(",").filter((c) => (COMMUNES as readonly string[]).includes(c))
      : [],
    minPrice: toNumber("min"),
    maxPrice: toNumber("max"),
    guests: toNumber("guests"),
    bedrooms: toNumber("dorm"),
    services: serv ? serv.split(",").filter((s) => SERVICE_KEYS.has(s)) : [],
  };
}

// Aplica los filtros a un URLSearchParams existente (preserva otras claves como las fechas)
export function applyFiltersToSearchParams(sp: URLSearchParams, f: Filters): void {
  const setOrDelete = (key: string, value: string) => {
    if (value) sp.set(key, value);
    else sp.delete(key);
  };

  setOrDelete("comuna", f.communes.join(","));
  setOrDelete("min", f.minPrice != null ? String(f.minPrice) : "");
  setOrDelete("max", f.maxPrice != null ? String(f.maxPrice) : "");
  setOrDelete("guests", f.guests != null ? String(f.guests) : "");
  setOrDelete("dorm", f.bedrooms != null ? String(f.bedrooms) : "");
  setOrDelete("serv", f.services.join(","));
}

/* -------------------------------------------------------------------------- */
/*  Lógica de filtrado                                                        */
/* -------------------------------------------------------------------------- */

export function applyFilters(list: Department[], f: Filters): Department[] {
  return list.filter((d) => {
    if (f.communes.length > 0 && !f.communes.includes(d.commune)) return false;
    if (f.minPrice != null && d.pricePerNight < f.minPrice) return false;
    if (f.maxPrice != null && d.pricePerNight > f.maxPrice) return false;
    if (f.guests != null && d.capacity < f.guests) return false;
    if (f.bedrooms != null && d.bedrooms < f.bedrooms) return false;

    if (f.services.length > 0) {
      const matchesAll = f.services.every((key) => {
        const svc = SERVICES.find((s) => s.key === key);
        return svc ? d.amenities.some((a) => svc.match(a)) : true;
      });
      if (!matchesAll) return false;
    }

    return true;
  });
}

export function countActiveFilters(f: Filters): number {
  return (
    f.communes.length +
    f.services.length +
    (f.minPrice != null ? 1 : 0) +
    (f.maxPrice != null ? 1 : 0) +
    (f.guests != null ? 1 : 0) +
    (f.bedrooms != null ? 1 : 0)
  );
}

export function hasActiveFilters(f: Filters): boolean {
  return countActiveFilters(f) > 0;
}

/* -------------------------------------------------------------------------- */
/*  Ordenamiento (se aplica DESPUÉS de filtrar)                               */
/* -------------------------------------------------------------------------- */

export type SortKey =
  | "recomendados"
  | "precio-asc"
  | "precio-desc"
  | "evaluacion"
  | "resenas"
  | "capacidad";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "recomendados", label: "Recomendados" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "evaluacion", label: "Mejor evaluación" },
  { value: "resenas", label: "Más reseñas" },
  { value: "capacidad", label: "Mayor capacidad" },
];

export const DEFAULT_SORT: SortKey = "recomendados";

export function parseSort(params: ReadableParams): SortKey {
  const raw = params.get("orden");
  return SORT_OPTIONS.some((o) => o.value === raw) ? (raw as SortKey) : DEFAULT_SORT;
}

export function applySort(list: Department[], sort: SortKey): Department[] {
  const sorted = [...list];
  switch (sort) {
    case "precio-asc":
      return sorted.sort((a, b) => a.pricePerNight - b.pricePerNight);
    case "precio-desc":
      return sorted.sort((a, b) => b.pricePerNight - a.pricePerNight);
    case "evaluacion":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "resenas":
      return sorted.sort((a, b) => b.reviewsCount - a.reviewsCount);
    case "capacidad":
      return sorted.sort((a, b) => b.capacity - a.capacity);
    case "recomendados":
    default:
      // Mantiene el orden original del catálogo
      return sorted;
  }
}
