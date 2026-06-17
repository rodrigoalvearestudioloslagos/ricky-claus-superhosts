const faqs = [
  {
    q: "¿Cómo funciona la reserva directa?",
    a: "Eliges tus fechas, completas el formulario de reserva y tu solicitud nos llega directamente a Ricky Claus Superhosts. Te confirmamos disponibilidad y coordinamos el pago sin pasar por plataformas externas, lo que nos permite ofrecerte el mejor precio.",
  },
  {
    q: "¿Cuál es la política de cancelación?",
    a: "Cancelación flexible: si cancelas hasta 7 días antes del check-in, te devolvemos el 100% del monto pagado. Entre 7 y 2 días antes, se reembolsa el 50%. Con menos de 48 horas no hay reembolso, pero siempre buscamos reagendar tu estadía.",
  },
  {
    q: "¿Qué incluye el precio por noche?",
    a: "El precio incluye el uso completo del departamento amoblado, Wi-Fi, ropa de cama y toallas, y todos los servicios indicados. Se agrega una tarifa única de limpieza por reserva, que se muestra de forma transparente en el resumen.",
  },
  {
    q: "¿Cómo es el check-in?",
    a: "La mayoría de nuestros departamentos cuenta con check-in autónomo mediante caja de seguridad o cerradura digital, disponible las 24 horas. Te enviamos las instrucciones detalladas el día previo a tu llegada.",
  },
  {
    q: "¿Puedo pagar en pesos chilenos?",
    a: "Sí. Aceptamos transferencia bancaria en pesos chilenos (CLP) y tarjetas. Coordinamos el medio de pago contigo al confirmar la reserva.",
  },
  {
    q: "¿Se permiten mascotas?",
    a: "Depende del departamento. Algunos aceptan mascotas bajo consulta previa. Escríbenos por WhatsApp y te confirmamos según el lugar que elijas.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section bg-gray-50">
      <div className="container max-w-3xl">
        <div className="text-center">
          <h2 className="section-title">Preguntas frecuentes</h2>
          <p className="mt-3 text-ink-500">Todo lo que necesitas saber antes de reservar.</p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-gray-100 bg-white p-5 [&_summary]:list-none"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-ink-900">
                {f.q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gray-100 text-ink-700 transition group-open:rotate-45">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                    <line x1="12" y1="5" x2="12" y2="19" strokeLinecap="round" />
                    <line x1="5" y1="12" x2="19" y2="12" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
