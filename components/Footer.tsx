"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n/context";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-3xl mb-4">Maison Émile</h3>
            <p className="font-accent text-lg text-white/70 italic mb-6">
              {t.footer.tagline}
            </p>
            <div className="flex gap-4">
              {["Instagram", "Facebook", "TripAdvisor"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-white/60 hover:text-accent transition-colors text-sm tracking-wider uppercase"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-accent mb-6">{t.footer.navigation}</h4>
            <ul className="space-y-3">
              {[
                { href: "/carte", label: t.nav.carte },
                { href: "/restaurant", label: t.nav.restaurant },
                { href: "/reservation", label: t.footer.reservation },
                { href: "/evenements", label: t.footer.privateEvents },
                { href: "/bons-cadeaux", label: t.nav.giftCards },
                { href: "/contact", label: t.nav.contact },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Horaires */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-accent mb-6">{t.footer.hours}</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <span className="text-white">{t.footer.lunch}</span>
                <br />{t.footer.lunchHours}
              </li>
              <li>
                <span className="text-white">{t.footer.dinner}</span>
                <br />{t.footer.dinnerHours}
              </li>
              <li>
                <span className="text-white/50">{t.footer.closedDays}</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-accent mb-6">{t.footer.contact}</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>12 Rue de la Paix</li>
              <li>75002 Paris</li>
              <li className="pt-2">
                <a href="tel:+33142601234" className="hover:text-accent transition-colors">
                  +33 1 42 60 12 34
                </a>
              </li>
              <li>
                <a href="mailto:contact@maison-emile.fr" className="hover:text-accent transition-colors">
                  contact@maison-emile.fr
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-heading text-lg mb-1">{t.footer.stayInformed}</h4>
              <p className="text-sm text-white/60">{t.footer.newsletterDesc}</p>
            </div>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={t.footer.emailPlaceholder}
                className="bg-white/10 border border-white/20 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent w-64"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-accent-light px-6 py-3 text-xs tracking-[0.15em] uppercase transition-colors"
              >
                {t.footer.subscribe}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>{t.footer.copyright}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/70 transition-colors">{t.footer.legalNotice}</a>
            <a href="#" className="hover:text-white/70 transition-colors">{t.footer.privacyPolicy}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
