import Link from "next/link";
import { site, whatsappLink } from "@/lib/config";
import { WhatsappIcon, MapPinIcon } from "@/components/ui/icons";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-bold text-ink-900">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-sm font-extrabold text-white">
              {site.initials}
            </span>
            <span className="text-lg">{site.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-ink-500">{site.description}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-900">Explorar</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-500">
            <li><Link href="/#departamentos" className="hover:text-brand-600">Departamentos</Link></li>
            <li><Link href="/#sobre" className="hover:text-brand-600">Sobre nosotros</Link></li>
            <li><Link href="/#como-funciona" className="hover:text-brand-600">Cómo funciona</Link></li>
            <li><Link href="/#opiniones" className="hover:text-brand-600">Opiniones</Link></li>
            <li><Link href="/#faq" className="hover:text-brand-600">Preguntas frecuentes</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-900">Información</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-500">
            <li><Link href="/#faq" className="hover:text-brand-600">Política de cancelación</Link></li>
            <li><Link href="/#faq" className="hover:text-brand-600">Reglas de la casa</Link></li>
            <li className="flex items-center gap-1.5"><MapPinIcon className="h-4 w-4" /> {site.city}</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-900">Contacto</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-500">
            <li><a href={`mailto:${site.email}`} className="hover:text-brand-600">{site.email}</a></li>
            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">{site.phone}</a></li>
          </ul>
          <a
            href={whatsappLink(`Hola ${site.name}, quiero más información sobre los departamentos disponibles.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-4"
          >
            <WhatsappIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-ink-500 sm:flex-row">
          <p>© {2026} {site.name}. Todos los derechos reservados.</p>
          <p>Arriendo directo · Sin comisiones de intermediarios</p>
        </div>
      </div>
    </footer>
  );
}
