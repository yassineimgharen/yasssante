import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, Award, Users, Clock, ArrowRight } from "lucide-react";
import therapistImg from "@/assets/therapist.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — Cabinet Kiné" },
      { name: "description", content: "Découvrez notre kinésithérapeute diplômé d'État et notre approche du soin centrée sur le patient." },
      { property: "og:title", content: "À propos — Cabinet Kiné" },
      { property: "og:description", content: "Une approche humaine et professionnelle de la kinésithérapie." },
    ],
  }),
  component: About,
});

const stats = [
  { icon: Users, value: "1500+", label: "Patients accompagnés" },
  { icon: Clock, value: "10 ans", label: "D'expérience" },
  { icon: Award, value: "Diplômé", label: "D'État" },
  { icon: GraduationCap, value: "Formé", label: "Aux dernières techniques" },
];

function About() {
  return (
    <>
      <section className="border-b border-border" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">À propos</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Un accompagnement humain et professionnel</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Depuis plus de dix ans, notre cabinet propose une kinésithérapie personnalisée fondée sur l'écoute, la rigueur et les techniques les plus récentes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <img src={therapistImg} alt="Kinésithérapeute du cabinet" loading="lazy" width={1000} height={1200} className="w-full rounded-3xl object-cover shadow-[var(--shadow-card)]" />
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Notre approche</h2>
            <div className="mt-5 space-y-4 text-muted-foreground">
              <p>Chaque patient bénéficie d'un bilan complet permettant d'établir un protocole de soins sur mesure. Nous prenons le temps d'écouter, d'expliquer et d'adapter chaque séance à votre évolution.</p>
              <p>Notre cabinet est équipé du matériel nécessaire à la rééducation moderne : table électrique, plateaux techniques, appareils de physiothérapie et espace dédié à la rééducation active.</p>
              <p>Nous intervenons aussi bien sur les pathologies aigües que chroniques, post-opératoires, sportives ou liées au vieillissement.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-6 text-center shadow-[var(--shadow-card)]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="mt-4 text-2xl font-bold tracking-tight">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Une question ? Parlons-en.</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Nous sommes à votre disposition pour répondre à toutes vos interrogations.</p>
        <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5">
          Prendre rendez-vous <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}