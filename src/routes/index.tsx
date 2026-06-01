import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartPulse, ShieldCheck, Sparkles, Activity, Dumbbell, Hand, Stethoscope, Quote, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import therapistImg from "@/assets/therapist.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cabinet Kiné — Votre santé, notre priorité" },
      { name: "description", content: "Cabinet de kinésithérapie à Paris : rééducation, traitement des douleurs et soins personnalisés." },
    ],
  }),
  component: Home,
});

const services = [
  { icon: Activity, title: "Rééducation fonctionnelle", desc: "Retrouvez mobilité et autonomie après une blessure ou une intervention chirurgicale." },
  { icon: HeartPulse, title: "Traitement des douleurs musculaires", desc: "Soulagement durable des douleurs chroniques et tensions musculaires." },
  { icon: Dumbbell, title: "Rééducation sportive", desc: "Reprise progressive et sécurisée de votre activité physique." },
  { icon: Hand, title: "Massage thérapeutique", desc: "Techniques manuelles pour relâcher les tensions et favoriser la récupération." },
];

const testimonials = [
  { name: "Marie L.", text: "Une équipe à l'écoute, professionnelle. J'ai retrouvé l'usage complet de mon épaule en quelques semaines." },
  { name: "Thomas R.", text: "Suivi remarquable après ma blessure au genou. Reprise du sport sereine grâce à un protocole précis." },
  { name: "Claire D.", text: "Cabinet moderne, accueil chaleureux. Les massages thérapeutiques sont d'une grande qualité." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Cabinet de kinésithérapie à Paris
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Votre santé,<br />
              <span className="text-primary">notre priorité.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Une approche humaine et personnalisée de la kinésithérapie pour vous accompagner vers le mieux-être, à chaque étape.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5">
                Prendre rendez-vous <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center rounded-full border border-border bg-background px-6 py-3 text-sm font-medium hover:bg-accent">
                Découvrir nos services
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-secondary" /> Diplômé d'État</div>
              <div className="flex items-center gap-2"><HeartPulse className="h-4 w-4 text-secondary" /> 10+ ans d'expérience</div>
              <div className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-secondary" /> Conventionné</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-2xl" aria-hidden />
            <img
              src={heroImg}
              alt="Cabinet de kinésithérapie moderne et lumineux"
              width={1600}
              height={1100}
              className="relative w-full rounded-3xl object-cover shadow-[var(--shadow-soft)]"
            />
          </div>
        </div>
      </section>

      {/* ABOUT preview */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <img src={therapistImg} alt="Portrait du kinésithérapeute" loading="lazy" width={1000} height={1200} className="w-full max-w-md rounded-3xl object-cover shadow-[var(--shadow-card)]" />
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">À propos</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Un cabinet à taille humaine, des soins sur mesure</h2>
            <p className="mt-5 text-muted-foreground">
              Notre cabinet vous accueille dans un espace moderne et apaisant, dédié à votre rétablissement. Nous combinons techniques manuelles éprouvées et approches contemporaines pour vous offrir un suivi de qualité.
            </p>
            <Link to="/a-propos" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
              En savoir plus <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">Nos services</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Des soins adaptés à chacun</h2>
            <p className="mt-4 text-muted-foreground">Une prise en charge globale pour répondre à tous vos besoins.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Témoignages</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">La confiance de nos patients</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <Quote className="h-6 w-6 text-primary/30" />
              <blockquote className="mt-3 text-sm leading-relaxed text-foreground">"{t.text}"</blockquote>
              <figcaption className="mt-5 flex items-center justify-between">
                <span className="text-sm font-semibold">{t.name}</span>
                <span className="flex gap-0.5 text-secondary">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl p-10 text-center md:p-16" style={{ background: "var(--gradient-primary)" }}>
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">Prêt à prendre soin de vous ?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/90">Contactez-nous pour planifier votre première séance. Réponse sous 24h.</p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3 text-sm font-medium text-primary shadow-lg transition-transform hover:-translate-y-0.5">
            Prendre rendez-vous <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
