import { useI18n } from "@/i18n/LanguageProvider";
import { LANGS } from "@/i18n/translations";
import { cn } from "@/lib/utils";

const LanguageSwitcher = () => {
  const { lang, setLang } = useI18n();
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-background/60 backdrop-blur p-1">
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={cn(
            "px-2.5 py-1 text-xs font-semibold rounded-full transition-smooth",
            lang === l.code
              ? "gradient-hero text-primary-foreground shadow-soft"
              : "text-muted-foreground hover:text-primary"
          )}
          aria-pressed={lang === l.code}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
