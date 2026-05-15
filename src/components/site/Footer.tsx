import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Mail, Phone, MapPin, GraduationCap } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { useI18n } from "@/i18n/LanguageProvider";

const Footer = () => {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border bg-secondary/40 mt-20">
      <div className="container py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-hero text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="font-bold text-lg">{siteConfig.name}</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">{t.footer.tagline}</p>
          <div className="mt-5 flex gap-3">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-soft transition-smooth hover:-translate-y-1 hover:text-primary"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-soft transition-smooth hover:-translate-y-1"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">{t.footer.quickLinks}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-smooth">{t.nav.home}</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-smooth">{t.nav.about}</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-smooth">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">{t.footer.contact}</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary" />{siteConfig.phone}</li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary" />{siteConfig.email}</li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary" />{siteConfig.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container py-5 text-xs text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}</p>
          <p>{t.footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
