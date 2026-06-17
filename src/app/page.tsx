import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import AboutHost from "@/components/home/AboutHost";
import DepartmentList from "@/components/departments/DepartmentList";
import MapSection from "@/components/home/MapSection";
import Reviews from "@/components/home/Reviews";
import FAQ from "@/components/home/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="departamentos" className="section scroll-mt-20">
        <div className="container">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="section-title">Departamentos disponibles</h2>
              <p className="mt-2 text-ink-500">Elige tu favorito y reserva directamente con nosotros.</p>
            </div>
          </div>
          <Suspense>
            <DepartmentList />
          </Suspense>
        </div>
      </section>

      <HowItWorks />
      <AboutHost />
      <Suspense>
        <MapSection />
      </Suspense>
      <Reviews />
      <FAQ />
    </>
  );
}
