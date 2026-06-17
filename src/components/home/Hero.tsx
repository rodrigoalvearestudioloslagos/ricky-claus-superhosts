import Image from "next/image";
import { Suspense } from "react";
import SearchBar from "@/components/home/SearchBar";
import { site } from "@/lib/config";
import { StarIcon, ShieldIcon, KeyIcon } from "@/components/ui/icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=2000&q=80"
          alt="Interior luminoso de un departamento turístico amoblado en Santiago de Chile"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />
      </div>

      <div className="container flex min-h-[78vh] flex-col justify-center py-20 text-white">
        <span className="chip w-fit bg-white/15 text-white backdrop-blur">
          <StarIcon className="h-3.5 w-3.5 text-accent-400" /> Superhosts · 4.9 · +370 reseñas verificadas
        </span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-brand-200">
          {site.name}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
          Estadías cortas en Santiago,{" "}
          <span className="text-brand-300">directo con tus anfitriones.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
          Departamentos amoblados y seleccionados en Providencia, Las Condes y Ñuñoa, listos para llegar
          y disfrutar. Reserva directa, sin comisiones de intermediarios y con atención personalizada.
        </p>

        <div className="mt-10 max-w-4xl">
          <Suspense>
            <SearchBar />
          </Suspense>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-white/90">
          <span className="flex items-center gap-2"><ShieldIcon className="h-5 w-5 text-brand-300" /> Reserva 100% directa</span>
          <span className="flex items-center gap-2"><KeyIcon className="h-5 w-5 text-brand-300" /> Check-in autónomo</span>
          <span className="flex items-center gap-2"><StarIcon className="h-5 w-5 text-amber-300" /> Anfitriones superhost</span>
        </div>
      </div>
    </section>
  );
}
