"use client";

import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];
const MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

function toKey(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export default function AvailabilityCalendar({
  bookedRanges,
}: {
  bookedRanges: { from: string; to: string }[];
}) {
  // Construye el set de días reservados
  const bookedDays = new Set<string>();
  for (const range of bookedRanges) {
    const start = new Date(range.from);
    const end = new Date(range.to);
    for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
      bookedDays.add(d.toISOString().split("T")[0]);
    }
  }

  const today = new Date();
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });

  function shift(delta: number) {
    setView((v) => {
      const m = v.month + delta;
      const year = v.year + Math.floor(m / 12);
      const month = ((m % 12) + 12) % 12;
      return { year, month };
    });
  }

  const firstDay = new Date(view.year, view.month, 1);
  // Lunes = 0
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const todayKey = today.toISOString().split("T")[0];

  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="rounded-3xl border border-gray-100 p-6">
      <div className="mb-4 flex items-center justify-between">
        <button onClick={() => shift(-1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-gray-100" aria-label="Mes anterior">
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <p className="font-semibold capitalize text-ink-900">
          {MONTHS[view.month]} {view.year}
        </p>
        <button onClick={() => shift(1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-gray-100" aria-label="Mes siguiente">
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-ink-500">
        {WEEKDAYS.map((w) => (
          <span key={w} className="py-1">{w}</span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <span key={i} />;
          const key = toKey(view.year, view.month, day);
          const isBooked = bookedDays.has(key);
          const isPast = key < todayKey;
          return (
            <span
              key={i}
              className={[
                "grid aspect-square place-items-center rounded-lg text-sm",
                isBooked
                  ? "bg-gray-100 text-gray-300 line-through"
                  : isPast
                  ? "text-gray-300"
                  : "font-medium text-ink-900",
              ].join(" ")}
            >
              {day}
            </span>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-5 text-xs text-ink-500">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-white ring-1 ring-gray-200" /> Disponible
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-gray-200" /> Reservado
        </span>
      </div>
    </div>
  );
}
