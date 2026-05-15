import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Users, Award, Sparkles, Quote, Star } from "lucide-react";
import heroImg from "@/assets/hero-classroom.jpg";
import studentsImg from "@/assets/students.jpg";
import lessonImg from "@/assets/lesson.jpg";
import { useI18n } from "@/i18n/LanguageProvider";

const featureIcons = [Award, Users, BookOpen, Sparkles];

const Home = () => {
  const { t } = useI18n();
  const features = t.home.features.map((f, i) => ({ ...f, icon: featureIcons[i] }));

  return (
    <>
      {/* Hero */}
      <section className="relative gradient-mesh overflow-hidden">
        <div className="container py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {t.home.badge}
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              {t.home.title1}{" "}
              <span className="text-gradient">{t.home.titleHighlight}</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">{t.home.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full gradient-hero px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:shadow-elegant hover:-translate-y-0.5"
              >
                {t.home.ctaPrimary} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold transition-smooth hover:border-primary hover:text-primary"
              >
                {t.home.ctaSecondary}
              </Link>
            </div>
            <div className="mt-10 flex gap-8">
              <div>
                <div className="text-3xl font-bold text-gradient">500+</div>
                <div className="text-sm text-muted-foreground">{t.home.stat1}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">15+</div>
                <div className="text-sm text-muted-foreground">{t.home.stat2}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">8 yrs</div>
                <div className="text-sm text-muted-foreground">{t.home.stat3}</div>
              </div>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="absolute -inset-8 gradient-hero opacity-25 blur-3xl rounded-full" />
            <img
              src={heroImg}
              alt="Students learning English at Oxford Educational Center"
              width={1536}
              height={1024}
              className="relative rounded-3xl shadow-elegant w-full h-auto object-cover ring-1 ring-border"
            />
            <div className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 glass rounded-2xl shadow-card p-4 animate-float">
              <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-hero text-primary-foreground">
                <Star className="h-5 w-5 fill-current" />
              </div>
              <div>
                <div className="text-sm font-semibold">4.9 / 5.0</div>
                <div className="text-xs text-muted-foreground">{t.home.rating}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="container py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">{t.home.whyTitle}</h2>
          <p className="mt-4 text-muted-foreground">{t.home.whyDesc}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant hover:border-primary/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-hero text-primary-foreground transition-smooth group-hover:scale-110 shadow-glow">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Image split 1 */}
      <section className="container py-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative">
          <div className="absolute -inset-6 gradient-hero opacity-15 blur-3xl rounded-full" />
          <img
            src={studentsImg}
            alt="Students collaborating"
            loading="lazy"
            width={1024}
            height={768}
            className="relative rounded-3xl shadow-card w-full h-auto object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">{t.home.communityTitle}</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{t.home.communityDesc}</p>
          <ul className="mt-6 space-y-3 text-sm">
            {t.home.communityList.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Image split 2 */}
      <section className="container pb-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl font-bold">{t.home.methodTitle}</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{t.home.methodDesc}</p>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
          >
            {t.home.discover} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="order-1 md:order-2 relative">
          <div className="absolute -inset-6 gradient-hero opacity-15 blur-3xl rounded-full" />
          <img
            src={lessonImg}
            alt="Teacher giving an English lesson"
            loading="lazy"
            width={1024}
            height={768}
            className="relative rounded-3xl shadow-card w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/40 py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">{t.home.testimonialsTitle}</h2>
            <p className="mt-4 text-muted-foreground">{t.home.testimonialsDesc}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.home.testimonials.map((tm) => (
              <div key={tm.name} className="rounded-2xl bg-card border border-border p-7 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant">
                <Quote className="h-8 w-8 text-primary/30" />
                <p className="mt-4 text-sm leading-relaxed">{tm.text}</p>
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-border">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-hero text-primary-foreground font-semibold">
                    {tm.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{tm.name}</div>
                    <div className="text-xs text-muted-foreground">{tm.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="rounded-3xl gradient-hero p-10 md:p-16 text-center text-primary-foreground shadow-elegant overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_50%)]" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold">{t.home.ctaTitle}</h2>
            <p className="mt-4 max-w-xl mx-auto opacity-90">{t.home.ctaDesc}</p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-primary shadow-soft transition-smooth hover:-translate-y-0.5"
            >
              {t.home.ctaPrimary} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
