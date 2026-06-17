import { site } from "@/lib/config";
import { StarIcon, HeartIcon, ShieldIcon, KeyIcon } from "@/components/ui/icons";

const points = [
  {
    icon: StarIcon,
    title: "Anfitriones con experiencia",
    text: "Años recibiendo viajeros de Chile y el mundo. Sabemos lo que necesitas para sentirte como en casa desde el primer minuto.",
  },
  {
    icon: HeartIcon,
    title: "Atención personalizada",
    text: "Te acompañamos antes, durante y después de tu estadía. Respondemos rápido por WhatsApp y resolvemos cualquier detalle.",
  },
  {
    icon: ShieldIcon,
    title: "Alojamientos seleccionados",
    text: "Cada departamento es elegido y preparado por nosotros: limpios, equipados y en barrios seguros y bien conectados.",
  },
  {
    icon: KeyIcon,
    title: "Reserva directa, sin comisiones",
    text: "Al reservar directo con nosotros evitas las comisiones de plataformas externas y accedes al mejor precio.",
  },
];

const stats = [
  { value: "+8 años", label: "como anfitriones" },
  { value: "20", label: "alojamientos seleccionados" },
  { value: "4.9★", label: "promedio de reseñas" },
  { value: "3", label: "comunas en Santiago" },
];

export default function AboutHost() {
  return (
    <section id="sobre" className="section scroll-mt-20 bg-brand-50">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Texto */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
              Sobre nosotros
            </p>
            <h2 className="section-title mt-3">Sobre {site.name}</h2>
            <p className="mt-4 leading-relaxed text-ink-700">
              Somos {site.name}, anfitriones locales dedicados al arriendo de departamentos para
              estadías cortas en Santiago. Nuestra misión es simple: ofrecer espacios impecables,
              una atención cercana y reservas directas, sin intermediarios.
            </p>
            <p className="mt-3 leading-relaxed text-ink-700">
              Trabajamos como <span className="font-semibold text-brand-700">Superhosts</span>:
              cuidamos cada detalle para que tu estadía en la ciudad sea cómoda, segura y memorable.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white p-4 text-center shadow-card">
                  <dt className="text-xl font-extrabold text-brand-600">{s.value}</dt>
                  <dd className="mt-1 text-xs text-ink-500">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Puntos */}
          <div className="grid gap-4 sm:grid-cols-2">
            {points.map((p) => (
              <div key={p.title} className="rounded-3xl bg-white p-6 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
