import { Link } from "@tanstack/react-router";
import { Activity, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Activity className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold">Cabinet Kiné</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Un accompagnement professionnel et personnalisé pour votre rééducation, votre confort et votre bien-être au quotidien.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Navigation</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Accueil</Link></li>
            <li><Link to="/a-propos" className="hover:text-primary">À propos</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" />12 rue de la Santé, 75014 Paris</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" />01 23 45 67 89</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" />contact@cabinet-kine.fr</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Cabinet Kiné. Tous droits réservés.
      </div>
    </footer>
  );
}