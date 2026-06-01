import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, HeartPulse, Dumbbell, Hand, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Cabinet Kiné" },
      { name: "description", content: "Rééducation fonctionnelle et sportive, traitement des douleurs et massages thérapeutiques." },
      { property: "og:title", content: "Services — Cabinet Kiné" },
      { property: "og:description", content: "Découvrez l'ensemble de nos prestations de kinésithérapie." },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: Activity,
    title: "Rééducation fonctionnelle",
    desc: "Restauration des capacités motrices après traumatisme, intervention chirurgicale ou maladie. Programme progressif et adapté.",
    points: ["Bilan initial complet", "Exercices ciblés", "Suivi de la progression"],
  },
  {
    icon: HeartPulse,
    title: "Traitement des douleurs musculaires",
    desc: "Prise en charge des douleurs chroniques, contractures, tendinopathies et troubles musculo-squelettiques.",
    points: ["Thérapie manuelle", "Physiothérapie", "Conseils ergonomiques"],
  },
  {
    icon: Dumbbell,
    title: "Rééducation sportive",
    desc: "Accompagnement des sportifs amateurs et confirmés pour un retour à la performance en toute sécurité.",
    points: ["Reprogrammation neuromusculaire", "Renforcement spécifique", "Prévention des récidives"],
  },
  {
    icon: Hand,
    title: "Massage thérapeutique",
    desc: "Techniques manuelles pour relâcher les tensions, améliorer la circulation et favoriser la récupération.",
    points: ["Massage décontracturant", "Drainage", "Relaxation profonde"],
  },
];

function Services() {
  return (
    <>
      <section className="border-b border-border" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Services</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Une expertise complète à votre service</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Découvrez l'ensemble de nos prestations conçues pour vous accompagner à chaque étape de votre parcours de soin.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.title} className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <s.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-xl font-semibold">{s.title}</h2>
              <p className="mt-3 text-muted-foreground">{s.desc}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-secondary" /> {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-3xl p-10 text-center md:p-14" style={{ background: "var(--gradient-primary)" }}>
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">Besoin d'un soin spécifique ?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/90">Contactez-nous pour discuter de votre situation et trouver la prise en charge adaptée.</p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3 text-sm font-medium text-primary shadow-lg transition-transform hover:-translate-y-0.5">
            Prendre rendez-vous <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}