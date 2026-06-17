# Estadía Santiago — Arriendo directo de departamentos turísticos

Página web moderna para arriendo **directo** de departamentos turísticos en Santiago de Chile,
inspirada en la experiencia de Airbnb / Booking pero enfocada en reservas directas, **sin comisiones de intermediarios**.

## ✨ Características

- **Inicio atractivo** con buscador de fechas, huéspedes y "Buscar disponibilidad".
- **Listado de departamentos** con tarjetas modernas (foto, ubicación, precio, capacidad, servicios).
- **Página de detalle** con galería con lightbox, descripción, servicios, reglas, mapa interactivo,
  calendario de disponibilidad y formulario de reserva.
- **Mapa interactivo** (Leaflet + OpenStreetMap, sin API key) con la ubicación de cada departamento.
- **Reserva directa** que genera un mensaje de WhatsApp con el resumen y los datos del huésped.
- **Secciones de confianza**: opiniones, cómo funciona, preguntas frecuentes y política de cancelación.
- **Botón flotante de WhatsApp** para contacto directo.
- Diseño **responsive**, rápido y elegante.

## 🧱 Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [React Leaflet](https://react-leaflet.js.org/) + OpenStreetMap para el mapa
- Listo para deploy en [Vercel](https://vercel.com/)

## 🚀 Cómo ejecutar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para compilar a producción:

```bash
npm run build
npm start
```

## 📁 Estructura

```
src/
├─ app/
│  ├─ layout.tsx                  # Layout raíz (navbar, footer, WhatsApp)
│  ├─ page.tsx                    # Página de inicio
│  ├─ globals.css                 # Estilos globales + utilidades Tailwind
│  └─ departamentos/[slug]/page.tsx  # Página individual de cada departamento
├─ components/                    # Componentes reutilizables (UI)
├─ data/departments.ts            # Datos ficticios de los 3 departamentos
└─ lib/
   ├─ config.ts                   # Config del sitio (WhatsApp, contacto, etc.)
   └─ utils.ts                    # Utilidades (formato CLP, fechas, etc.)
```

## ⚙️ Configuración

Edita [`src/lib/config.ts`](src/lib/config.ts) para personalizar:

- `whatsapp`: número de WhatsApp en formato internacional (ej. `56912345678`).
- `email`, `phone`, `instagram`: datos de contacto.
- `cleaningFee`: tarifa de limpieza por reserva.

Los departamentos se editan en [`src/data/departments.ts`](src/data/departments.ts).

## 🗺️ Sobre el mapa

Esta primera versión usa **Leaflet con tiles de OpenStreetMap/CartoDB**, que no requieren API key.
Si más adelante quieres migrar a **Google Maps** o **Mapbox**, solo debes reemplazar el
componente [`MapView`](src/components/MapView.tsx).

## 📦 Deploy en Vercel

1. Sube el proyecto a GitHub.
2. Importa el repositorio en [vercel.com](https://vercel.com/new).
3. Vercel detecta Next.js automáticamente — no requiere configuración extra.

## 🔜 Próximos pasos sugeridos

- Backend / base de datos para reservas reales (ej. Supabase) y pasarela de pago.
- Panel de administración para gestionar departamentos y disponibilidad.
- Autenticación de usuarios y bloqueo automático de fechas reservadas.
