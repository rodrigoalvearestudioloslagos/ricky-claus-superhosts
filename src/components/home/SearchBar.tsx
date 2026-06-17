"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarIcon, UsersIcon, SearchIcon } from "@/components/ui/icons";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState(2);

  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkin) params.set("checkin", checkin);
    if (checkout) params.set("checkout", checkout);
    params.set("guests", String(guests));
    router.push(`/?${params.toString()}#departamentos`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid gap-3 rounded-3xl bg-white p-3 shadow-card sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] ${
        compact ? "" : "lg:items-end"
      }`}
    >
      <Field label="Llegada" icon={<CalendarIcon className="h-4 w-4 text-brand-600" />}>
        <input
          type="date"
          min={today}
          value={checkin}
          onChange={(e) => {
            setCheckin(e.target.value);
            if (checkout && e.target.value >= checkout) setCheckout("");
          }}
          className="w-full bg-transparent text-sm text-ink-900 focus:outline-none"
          required
        />
      </Field>

      <Field label="Salida" icon={<CalendarIcon className="h-4 w-4 text-brand-600" />}>
        <input
          type="date"
          min={checkin || today}
          value={checkout}
          onChange={(e) => setCheckout(e.target.value)}
          className="w-full bg-transparent text-sm text-ink-900 focus:outline-none"
          required
        />
      </Field>

      <Field label="Huéspedes" icon={<UsersIcon className="h-4 w-4 text-brand-600" />}>
        <select
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="w-full bg-transparent text-sm text-ink-900 focus:outline-none"
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "huésped" : "huéspedes"}
            </option>
          ))}
        </select>
      </Field>

      <button type="submit" className="btn-primary h-full min-h-[58px] lg:px-7">
        <SearchIcon className="h-4 w-4" />
        Buscar disponibilidad
      </button>
    </form>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 px-4 py-2.5 transition focus-within:border-brand-300 focus-within:bg-white">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white shadow-sm">{icon}</span>
      <span className="flex-1">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-500">{label}</span>
        {children}
      </span>
    </label>
  );
}
