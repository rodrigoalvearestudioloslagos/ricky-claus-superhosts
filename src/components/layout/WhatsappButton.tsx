import { site, whatsappLink } from "@/lib/config";
import { WhatsappIcon } from "@/components/ui/icons";

export default function WhatsappButton() {
  return (
    <a
      href={whatsappLink(`Hola ${site.name}, quiero más información sobre los departamentos disponibles.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe57]"
    >
      <WhatsappIcon className="h-6 w-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
