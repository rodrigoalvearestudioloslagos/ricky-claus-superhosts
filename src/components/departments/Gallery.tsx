"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const go = (dir: number) =>
    setActive((a) => (a + dir + images.length) % images.length);

  return (
    <>
      {/* Grid de galería */}
      <div className="grid grid-cols-4 gap-2 overflow-hidden rounded-3xl sm:h-[420px]">
        <button
          onClick={() => setLightbox(true)}
          className="relative col-span-4 h-64 sm:col-span-2 sm:h-full"
        >
          <Image
            src={images[0]}
            alt={name}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition hover:brightness-95"
          />
        </button>
        <div className="col-span-4 grid grid-cols-2 gap-2 sm:col-span-2">
          {images.slice(1, 5).map((src, i) => (
            <button
              key={src}
              onClick={() => {
                setActive(i + 1);
                setLightbox(true);
              }}
              className="relative h-32 sm:h-[206px]"
            >
              <Image
                src={src}
                alt={`${name} foto ${i + 2}`}
                fill
                sizes="25vw"
                className="object-cover transition hover:brightness-95"
              />
              {i === 3 && images.length > 5 && (
                <span className="absolute inset-0 grid place-items-center bg-black/40 text-sm font-semibold text-white">
                  +{images.length - 5} fotos
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setLightbox(false)}
            aria-label="Cerrar"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>

          <button
            className="absolute left-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Anterior"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          <div className="relative h-[70vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[active]} alt={`${name} foto ${active + 1}`} fill className="object-contain" />
          </div>

          <button
            className="absolute right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Siguiente"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>

          <span className="absolute bottom-5 rounded-full bg-white/10 px-3 py-1 text-sm text-white">
            {active + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  );
}
