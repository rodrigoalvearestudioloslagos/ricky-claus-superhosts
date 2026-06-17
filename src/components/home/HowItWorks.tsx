import { SearchIcon, CalendarIcon, KeyIcon } from "@/components/ui/icons";

const steps = [
  {
    icon: SearchIcon,
    title: "Busca y elige",
    text: "Selecciona tus fechas y la cantidad de huéspedes. Explora fotos, ubicación y servicios de cada departamento.",
  },
  {
    icon: CalendarIcon,
    title: "Reserva directo",
    text: "Completa el formulario de reserva. Sin intermediarios, sin comisiones extra y con el mejor precio.",
  },
  {
    icon: KeyIcon,
    title: "Disfruta tu estadía",
    text: "Recibe las instrucciones de check-in autónomo y vive Santiago como en casa, con soporte 24/7.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="section bg-gray-50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Reservar es muy simple</h2>
          <p className="mt-3 text-ink-500">
            Tres pasos para asegurar tu departamento en Santiago, sin pasar por plataformas que cobran comisiones.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-3xl bg-white p-7 shadow-card">
              <span className="absolute right-6 top-6 text-5xl font-extrabold text-gray-100">{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink-900">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-500">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
