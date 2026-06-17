"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Department } from "@/types/department";
import { site, whatsappLink } from "@/lib/config";
import { formatCLP, nightsBetween, formatDateCL } from "@/lib/utils";
import { StarIcon, WhatsappIcon } from "@/components/ui/icons";

function rangesOverlap(checkin: string, checkout: string, booked: { from: string; to: string }[]) {
  const start = new Date(checkin).getTime();
  const end = new Date(checkout).getTime();
  return booked.some((r) => {
    const bStart = new Date(r.from).getTime();
    const bEnd = new Date(r.to).getTime();
    return start < bEnd && end > bStart;
  });
}

export default function BookingForm({ department }: { department: Department }) {
  const params = useSearchParams();
  const today = new Date().toISOString().split("T")[0];

  const [checkin, setCheckin] = useState(params.get("checkin") ?? "");
  const [checkout, setCheckout] = useState(params.get("checkout") ?? "");
  const [guests, setGuests] = useState(
    Math.min(Number(params.get("guests")) || 2, department.capacity),
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [attempted, setAttempted] = useState(false);

  const nights = nightsBetween(checkin, checkout);
  const subtotal = nights * department.pricePerNight;
  const total = subtotal + (nights > 0 ? site.cleaningFee : 0);

  // ---- Validaciones ----
  const conflict = useMemo(() => {
    if (nights <= 0) return false;
    return rangesOverlap(checkin, checkout, department.bookedRanges);
  }, [checkin, checkout, nights, department.bookedRanges]);

  const datesIncomplete = !checkin || !checkout;
  // Salida anterior o igual a la entrada (con ambas fechas presentes)
  const checkoutInvalid = !!checkin && !!checkout && nights <= 0;
  const guestsExceeded = guests > department.capacity;
  const nameMissing = !name.trim();
  const contactMissing = !email.trim() && !phone.trim();

  const valid =
    !datesIncomplete &&
    !checkoutInvalid &&
    nights > 0 &&
    !conflict &&
    !guestsExceeded &&
    !nameMissing &&
    !contactMissing;

  // Lista de datos obligatorios faltantes (se muestra al intentar enviar)
  const missing: string[] = [];
  if (datesIncomplete) missing.push("selecciona las fechas de entrada y salida");
  if (nameMissing) missing.push("ingresa tu nombre");
  if (contactMissing) missing.push("ingresa un teléfono o email");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAttempted(true);
    if (!valid) return;

    const contactLines = [
      email.trim() ? `Email: ${email.trim()}` : "",
      phone.trim() ? `Teléfono: ${phone.trim()}` : "",
    ].filter(Boolean);

    const lines = [
      `Hola ${site.name}, quiero consultar disponibilidad para *${department.name}* ` +
        `(${department.neighborhood}, ${department.commune}) desde ${formatDateCL(checkin)} ` +
        `hasta ${formatDateCL(checkout)}, para ${guests} ${guests === 1 ? "huésped" : "huéspedes"}.`,
      ``,
      `🌙 Noches: ${nights}`,
      `💰 Total estimado: ${formatCLP(total)} (incluye limpieza ${formatCLP(site.cleaningFee)})`,
      ``,
      `Mi nombre es ${name.trim()}.`,
      ...contactLines,
      message.trim() ? `\nMensaje: ${message.trim()}` : "",
    ].filter((l) => l !== "");

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-gray-100 bg-white p-6 shadow-card"
    >
      <div className="flex items-baseline justify-between">
        <p>
          <span className="text-2xl font-bold text-ink-900">{formatCLP(department.pricePerNight)}</span>
          <span className="text-ink-500"> / noche</span>
        </p>
        <span className="flex items-center gap-1 text-sm font-medium text-ink-900">
          <StarIcon className="h-4 w-4 text-amber-400" />
          {department.rating.toFixed(2)} · {department.reviewsCount}
        </span>
      </div>

      {/* Fechas */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">Entrada</span>
          <input
            type="date"
            min={today}
            value={checkin}
            onChange={(e) => {
              setCheckin(e.target.value);
              if (checkout && e.target.value >= checkout) setCheckout("");
            }}
            className="input"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">Salida</span>
          <input
            type="date"
            min={checkin || today}
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            className="input"
          />
        </label>
      </div>

      {/* Huéspedes */}
      <label className="mt-3 block">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">Huéspedes</span>
        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="input">
          {Array.from({ length: department.capacity }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "huésped" : "huéspedes"}
            </option>
          ))}
        </select>
      </label>

      {/* Datos del huésped */}
      <div className="mt-3 grid gap-3">
        <input
          type="text"
          placeholder="Nombre completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="tel"
            placeholder="Teléfono / WhatsApp"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input"
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
          />
        </div>
        <textarea
          placeholder="Mensaje (opcional): cuéntanos sobre tu viaje, horario de llegada, etc."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="input resize-none"
        />
      </div>

      {/* Avisos de validación */}
      {checkoutInvalid && (
        <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700">
          La fecha de salida debe ser posterior a la de entrada.
        </p>
      )}
      {conflict && (
        <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700">
          Esas fechas ya están reservadas. Revisa el calendario y elige otras.
        </p>
      )}
      {guestsExceeded && (
        <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-700">
          Este departamento admite hasta {department.capacity} huéspedes.
        </p>
      )}
      {attempted && missing.length > 0 && (
        <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-700">
          Para enviar tu solicitud: {missing.join(", ")}.
        </div>
      )}

      {/* Resumen de precio */}
      {nights > 0 && !conflict && (
        <div className="mt-5 space-y-2 border-t border-gray-100 pt-5 text-sm">
          <div className="flex justify-between text-ink-700">
            <span>
              {formatCLP(department.pricePerNight)} × {nights} noche{nights > 1 ? "s" : ""}
            </span>
            <span>{formatCLP(subtotal)}</span>
          </div>
          <div className="flex justify-between text-ink-700">
            <span>Tarifa de limpieza</span>
            <span>{formatCLP(site.cleaningFee)}</span>
          </div>
          <div className="flex justify-between border-t border-gray-100 pt-3 text-base font-bold text-ink-900">
            <span>Total estimado</span>
            <span>{formatCLP(total)}</span>
          </div>
        </div>
      )}

      <button type="submit" className="btn-primary mt-5 w-full">
        <WhatsappIcon className="h-4 w-4" />
        Solicitar reserva por WhatsApp
      </button>

      <p className="mt-3 text-center text-xs text-ink-500">
        No se te cobrará nada todavía. Confirmamos disponibilidad y coordinamos el pago contigo.
      </p>
    </form>
  );
}
