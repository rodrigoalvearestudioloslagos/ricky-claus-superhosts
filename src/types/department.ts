export interface Review {
  author: string;
  date: string;
  rating: number;
  comment: string;
}

export interface Department {
  slug: string;
  name: string;
  commune: string; // Comuna (Providencia, Las Condes, Ñuñoa)
  neighborhood: string; // Barrio o zona dentro de la comuna
  location: string; // Texto de ubicación mostrado (barrio, comuna)
  address: string; // Dirección ficticia aproximada
  pricePerNight: number;
  capacity: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  amenities: string[];
  rules: string[];
  images: string[];
  coordinates: { lat: number; lng: number };
  reviews: Review[];
  // Rangos de fechas ya reservadas (mock de disponibilidad) en formato YYYY-MM-DD
  bookedRanges: { from: string; to: string }[];
}
