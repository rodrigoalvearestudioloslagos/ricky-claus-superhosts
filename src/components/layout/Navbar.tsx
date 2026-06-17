"use client";

import Link from "next/link";
import { useState } from "react";
import { site, whatsappLink } from "@/lib/config";
import { WhatsappIcon } from "@/components/ui/icons";

const links = [
  { href: "/#departamentos", label: "Departamentos" },
  { href: "/#sobre", label: "Sobre nosotros" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#opiniones", label: "Opiniones" },
  { href: "/#faq", label: "Preguntas" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-ink-900">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-sm font-extrabold text-white shadow-sm">
            {site.initials}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base tracking-tight">{site.shortName}</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-600">Superhosts</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-gray-100 hover:text-ink-900"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={whatsappLink(`Hola ${site.name}, quiero más información sobre los departamentos disponibles.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <WhatsappIcon className="h-4 w-4" />
            Contactar
          </a>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl ring-1 ring-gray-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-gray-100 bg-white md:hidden">
          <div className="container flex flex-col gap-1 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-gray-100"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={whatsappLink(`Hola ${site.name}, quiero más información sobre los departamentos disponibles.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2"
            >
              <WhatsappIcon className="h-4 w-4" />
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
