"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import Link from "next/link";
import { formatCLP } from "@/lib/utils";

export interface MapMarker {
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
  price?: number;
  slug?: string;
}

function makeIcon(label?: string) {
  const html = label
    ? `<div class="map-pin map-pin--price">${label}</div>`
    : `<div class="map-pin"></div>`;
  return L.divIcon({
    html,
    className: "map-pin-wrapper",
    iconSize: label ? [70, 30] : [22, 22],
    iconAnchor: label ? [35, 30] : [11, 22],
  });
}

export default function MapView({
  markers,
  center,
  zoom = 13,
  height = 420,
}: {
  markers: MapMarker[];
  center: [number, number];
  zoom?: number;
  height?: number;
}) {
  return (
    <>
      <style>{`
        .map-pin-wrapper { background: transparent; border: none; }
        .map-pin {
          width: 22px; height: 22px; border-radius: 9999px;
          background: #e11d48; border: 3px solid #fff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
        .map-pin--price {
          width: auto; height: auto; padding: 5px 10px; border-radius: 9999px;
          font-size: 12px; font-weight: 700; color: #fff; white-space: nowrap;
          display: inline-block;
        }
      `}</style>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height, width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        {markers.map((m, i) => (
          <Marker
            key={m.slug ?? `${m.lat},${m.lng},${i}`}
            position={[m.lat, m.lng]}
            icon={makeIcon(m.price ? formatCLP(m.price) : undefined)}
          >
            <Popup>
              <div className="space-y-1">
                <p className="font-semibold text-ink-900">{m.title}</p>
                {m.subtitle && <p className="text-xs text-ink-500">{m.subtitle}</p>}
                {m.price && <p className="text-sm text-ink-700">{formatCLP(m.price)} / noche</p>}
                {m.slug && (
                  <Link href={`/departamentos/${m.slug}`} className="text-sm font-semibold text-brand-600">
                    Ver detalle →
                  </Link>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </>
  );
}
