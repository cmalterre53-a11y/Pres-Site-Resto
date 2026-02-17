"use client";

import Hero from "@/components/Hero";
import SectionReveal from "@/components/SectionReveal";
import ContactForm from "@/components/ContactForm";
import { useTranslation } from "@/i18n/context";

export default function ContactPage() {
  const { t } = useTranslation();

  return (
    <>
      <Hero
        title={t.contact.heroTitle}
        subtitle={t.contact.heroSubtitle}
        imageSrc="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80"
        fullHeight={false}
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Infos */}
            <div>
              <SectionReveal>
                <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.contact.findUsLabel}</span>
                <h2 className="font-heading text-4xl text-primary mb-8">{t.contact.practicalInfo}</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xs tracking-[0.15em] uppercase text-accent mb-3">{t.contact.address}</h3>
                    <p className="text-text-muted">
                      12 Rue de la Paix<br />
                      75002 Paris, France
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs tracking-[0.15em] uppercase text-accent mb-3">{t.contact.phone}</h3>
                    <a href="tel:+33142601234" className="text-text-muted hover:text-accent transition-colors">
                      +33 1 42 60 12 34
                    </a>
                  </div>

                  <div>
                    <h3 className="text-xs tracking-[0.15em] uppercase text-accent mb-3">{t.contact.email}</h3>
                    <a href="mailto:contact@maison-emile.fr" className="text-text-muted hover:text-accent transition-colors">
                      contact@maison-emile.fr
                    </a>
                  </div>

                  <div>
                    <h3 className="text-xs tracking-[0.15em] uppercase text-accent mb-3">{t.contact.hours}</h3>
                    <div className="text-text-muted space-y-1 text-sm">
                      <p><span className="text-text font-medium">{t.contact.lunchLabel}</span> — {t.contact.lunchHours}</p>
                      <p><span className="text-text font-medium">{t.contact.dinnerLabel}</span> — {t.contact.dinnerHours}</p>
                      <p className="text-text-muted/60">{t.contact.closedDays}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs tracking-[0.15em] uppercase text-accent mb-3">{t.contact.access}</h3>
                    <div className="text-text-muted space-y-2 text-sm">
                      <p><span className="text-text font-medium">{t.contact.metro}</span> — {t.contact.metroDetails}</p>
                      <p><span className="text-text font-medium">{t.contact.parking}</span> — {t.contact.parkingDetails}</p>
                      <p><span className="text-text font-medium">{t.contact.valet}</span> — {t.contact.valetDetails}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs tracking-[0.15em] uppercase text-accent mb-3">{t.contact.socialMedia}</h3>
                    <div className="flex gap-6">
                      {["Instagram", "Facebook", "TripAdvisor"].map((social) => (
                        <a
                          key={social}
                          href="#"
                          className="text-text-muted hover:text-accent transition-colors text-sm"
                        >
                          {social}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            </div>

            {/* Form */}
            <div>
              <SectionReveal delay={0.2}>
                <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.contact.writeLabel}</span>
                <h2 className="font-heading text-4xl text-primary mb-8">{t.contact.contactUs}</h2>
                <ContactForm />
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[500px] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.3265364!3d48.8682522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sRue%20de%20la%20Paix%2C%2075002%20Paris!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localisation Maison Émile"
        />
      </section>
    </>
  );
}
