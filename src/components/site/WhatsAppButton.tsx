import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";
import { useI18n } from "@/i18n/LanguageProvider";

const WhatsAppButton = () => {
  const { t } = useI18n();
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappTooltip}
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-whatsapp animate-pulse-ring" aria-hidden />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-elegant transition-smooth group-hover:scale-110">
        <MessageCircle className="h-7 w-7" />
      </span>
      <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background opacity-0 transition-smooth group-hover:opacity-100">
        {t.common.whatsappTooltip}
      </span>
    </a>
  );
};

export default WhatsAppButton;
