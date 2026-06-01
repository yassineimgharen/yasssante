import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cabinet Kiné" },
      { name: "description", content: "Prenez rendez-vous au cabinet de kinésithérapie. Adresse, téléphone et formulaire de contact." },
      { property: "og:title", content: "Contact — Cabinet Kiné" },
      { property: "og:description", content: "Contactez votre kinésithérapeute pour un rendez-vous." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  message: z.string().trim().min(10, "Message trop court").max(1000),
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <>
      <section className="border-b border-border" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Contact</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Prenons rendez-vous</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Une question, une demande de rendez-vous ? Nous vous répondons sous 24h ouvrées.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-5">
          <form onSubmit={submit} className="lg:col-span-3 rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
            <h2 className="text-2xl font-semibold">Envoyez-nous un message</h2>
            <p className="mt-2 text-sm text-muted-foreground">Tous les champs sont obligatoires.</p>

            {sent && (
              <div className="mt-6 flex items-center gap-2 rounded-xl bg-secondary-soft p-4 text-sm text-secondary-foreground">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                Message envoyé. Nous reviendrons vers vous très rapidement.
              </div>
            )}

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">Nom complet</label>
                <input
                  id="name" type="text" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Marie Dupont"
                />
                {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium">Email</label>
                <input
                  id="email" type="email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="marie@exemple.fr"
                />
                {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium">Message</label>
                <textarea
                  id="message" rows={5} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full resize-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Décrivez votre demande..."
                />
                {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
              </div>
              <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5">
                Envoyer le message <Send className="h-4 w-4" />
              </button>
            </div>
          </form>

          <aside className="lg:col-span-2 space-y-4">
            {[
              { icon: MapPin, title: "Adresse", text: "12 rue de la Santé\n75014 Paris" },
              { icon: Phone, title: "Téléphone", text: "01 23 45 67 89" },
              { icon: Mail, title: "Email", text: "contact@cabinet-kine.fr" },
              { icon: Clock, title: "Horaires", text: "Lun–Ven : 8h – 19h\nSam : 9h – 13h" },
            ].map((c) => (
              <div key={c.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{c.title}</div>
                  <div className="mt-1 whitespace-pre-line text-sm text-muted-foreground">{c.text}</div>
                </div>
              </div>
            ))}
          </aside>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-card)]">
          <iframe
            title="Localisation du cabinet"
            src="https://www.openstreetmap.org/export/embed.html?bbox=2.331%2C48.828%2C2.345%2C48.838&layer=mapnik"
            className="h-[400px] w-full"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}