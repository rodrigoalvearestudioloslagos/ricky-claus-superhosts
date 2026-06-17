import { departments } from "@/data/departments";
import { StarIcon } from "@/components/ui/icons";
import { formatDateCL } from "@/lib/utils";

// Selecciona reseñas destacadas de todos los departamentos
const featured = departments
  .flatMap((d) => d.reviews.map((r) => ({ ...r, place: d.neighborhood })))
  .filter((r) => r.rating === 5)
  .slice(0, 6);

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} filled={i < n} className="h-4 w-4" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="opiniones" className="section">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Lo que dicen los huéspedes de Ricky Claus Superhosts</h2>
          <p className="mt-3 text-ink-500">
            Más de 370 reseñas verificadas de viajeros que se alojaron con nosotros, con un promedio de 4.9 estrellas.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((r, i) => (
            <figure key={i} className="flex flex-col rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
              <Stars n={r.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-700">“{r.comment}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 font-semibold text-brand-700">
                  {r.author.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink-900">{r.author}</span>
                  <span className="block text-xs text-ink-500">
                    {r.place} · {formatDateCL(r.date)}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
