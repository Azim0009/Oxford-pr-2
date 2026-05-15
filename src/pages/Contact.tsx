import { Phone, MapPin, Clock, Instagram, MessageCircle, ArrowRight } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { useI18n } from "@/i18n/LanguageProvider";

const Contact = () => {
  const { t } = useI18n();

  return (
    <>
      <section className="gradient-mesh py-20">
        <div className="container text-center max-w-3xl mx-auto animate-fade-in-up">
          <span className="inline-flex items-center rounded-full glass px-4 py-1.5 text-xs font-medium">
            {t.contact.badge}
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-bold leading-tight">{t.contact.title}</h1>
          <p className="mt-5 text-lg text-muted-foreground">{t.contact.subtitle}</p>
        </div>
      </section>

      {/* Action buttons */}
      <section className="container py-16 grid gap-6 lg:grid-cols-3">
        {/* WhatsApp - prominent */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative lg:col-span-3 overflow-hidden rounded-3xl bg-whatsapp text-whatsapp-foreground p-8 md:p-10 shadow-elegant transition-smooth hover:-translate-y-1"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_60%)]" />
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
            <div className="flex items-center gap-5">
              <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                <span className="absolute inset-0 rounded-2xl bg-white/30 animate-pulse-ring" />
                <MessageCircle className="relative h-8 w-8" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider opacity-80">{t.common.fastestReply}</div>
                <h2 className="text-2xl md:text-3xl font-bold">{t.contact.whatsappTitle}</h2>
                <p className="mt-1 text-sm opacity-90 max-w-md">{t.contact.whatsappDesc}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white text-whatsapp px-6 py-3 text-sm font-semibold shadow-soft group-hover:gap-3 transition-all">
              {t.contact.whatsappBtn} <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </a>

        {/* Call */}
        <a
          href={siteConfig.phoneHref}
          className="group rounded-3xl border border-border bg-card p-8 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant hover:border-primary/40"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-hero text-primary-foreground shadow-glow">
            <Phone className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-xl font-bold">{t.contact.callTitle}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{t.contact.callDesc}</p>
          <p className="mt-4 font-semibold text-primary">{siteConfig.phone}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all">
            {t.contact.callBtn} <ArrowRight className="h-4 w-4" />
          </span>
        </a>

        {/* Instagram */}
        <a
          href={siteConfig.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-3xl border border-border bg-card p-8 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant hover:border-primary/40"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 text-white shadow-glow">
            <Instagram className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-xl font-bold">{t.contact.instagramTitle}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{t.contact.instagramDesc}</p>
          <p className="mt-4 font-semibold text-primary">@oxford_ec</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all">
            {t.contact.instagramBtn} <ArrowRight className="h-4 w-4" />
          </span>
        </a>

        {/* Visit info */}
        <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-hero text-primary-foreground shadow-glow">
            <MapPin className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-xl font-bold">{t.contact.infoTitle}</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 mt-1 text-primary shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">{t.contact.phone}</div>
                <a href={siteConfig.phoneHref} className="font-medium hover:text-primary transition-smooth">
                  {siteConfig.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-1 text-primary shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">{t.contact.address}</div>
                <div className="font-medium">{siteConfig.address}</div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-4 w-4 mt-1 text-primary shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">{t.contact.hours}</div>
                <div className="font-medium">{siteConfig.workingHours}</div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Map */}
     {/* <section className="container pb-20">
  <h2 className="text-2xl md:text-3xl font-bold mb-6">
    {t.contact.mapTitle}
  </h2>

  <div className="rounded-3xl overflow-hidden border border-border shadow-card">
    <iframe
      title="Dushanbe Map"
      src="https://www.google.com/maps?q=Dushanbe,Tajikistan&output=embed"
      className="w-full h-[450px] border-0"
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</section> */}
    </>
  );
};

export default Contact;
