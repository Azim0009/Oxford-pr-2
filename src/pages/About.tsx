import { Target, Eye, Lightbulb } from "lucide-react";
import aboutImg from "@/assets/about.jpg";
import { useI18n } from "@/i18n/LanguageProvider";

const valueIcons = [Target, Eye, Lightbulb];

const About = () => {
  const { t } = useI18n();
  const values = t.about.values.map((v, i) => ({ ...v, icon: valueIcons[i] }));

  return (
    <>
      <section className="gradient-mesh py-20">
        <div className="container text-center max-w-3xl mx-auto animate-fade-in-up">
          <span className="inline-flex items-center rounded-full glass px-4 py-1.5 text-xs font-medium">
            {t.about.badge}
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-bold leading-tight">
            {t.about.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">{t.about.subtitle}</p>
        </div>
      </section>

      <section className="container py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="absolute -inset-6 gradient-hero opacity-15 blur-3xl rounded-full" />
          <img
            src={aboutImg}
            alt="Oxford Educational Center interior"
            loading="lazy"
            width={1024}
            height={768}
            className="relative rounded-3xl shadow-card w-full h-auto object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold">{t.about.whoTitle}</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{t.about.whoP1}</p>
          <p className="mt-4 text-muted-foreground leading-relaxed">{t.about.whoP2}</p>
        </div>
      </section>

      <section className="container pb-20 grid gap-6 md:grid-cols-3">
        {values.map((c) => (
          <div key={c.title} className="rounded-2xl border border-border bg-card p-7 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-hero text-primary-foreground shadow-glow">
              <c.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">{t.about.teachersTitle}</h2>
            <p className="mt-4 text-muted-foreground">{t.about.teachersDesc}</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.teachers.map((tc) => (
              <div key={tc.name} className="rounded-2xl bg-card border border-border overflow-hidden shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant">
                <div className="aspect-square gradient-hero flex items-center justify-center text-primary-foreground text-5xl font-bold">
                  {tc.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold">{tc.name}</h3>
                  <p className="text-xs text-primary mt-1">{tc.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{tc.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
