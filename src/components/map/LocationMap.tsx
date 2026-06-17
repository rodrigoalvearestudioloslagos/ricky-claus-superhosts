"use client";

import dynamic from "next/dynamic";
import type { MapMarker } from "@/components/map/MapView";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center rounded-2xl bg-gray-100 text-sm text-ink-500">
      Cargando mapa…
    </div>
  ),
});

export default function LocationMap(props: {
  markers: MapMarker[];
  center: [number, number];
  zoom?: number;
  height?: number;
}) {
  return (
    <div
      className="overflow-hidden rounded-2xl"
      style={{ height: props.height ?? 420 }}
    >
      <MapView {...props} />
    </div>
  );
}
