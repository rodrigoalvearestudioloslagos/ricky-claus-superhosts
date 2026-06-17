export const site = {
  name: "Ricky Claus Superhosts",
  shortName: "Ricky Claus",
  initials: "RC",
  tagline: "Arriendos de corta estadía en Santiago, directo con tus anfitriones",
  description:
    "Ricky Claus Superhosts: departamentos amoblados y seleccionados para estadías cortas en las mejores comunas de Santiago. Reserva directa, sin comisiones de intermediarios y con atención personalizada.",
  // Número de WhatsApp en formato internacional sin signos (ej: 56912345678)
  whatsapp: "56912345678",
  email: "reservas@rickyclaus.cl",
  phone: "+56 9 1234 5678",
  instagram: "https://instagram.com",
  // Tarifa de limpieza única por reserva (CLP)
  cleaningFee: 18000,
  city: "Santiago, Chile",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
