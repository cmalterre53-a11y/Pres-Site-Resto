"use client";

import Hero from "@/components/Hero";
import SectionReveal from "@/components/SectionReveal";
import ReservationForm from "@/components/ReservationForm";
import { useTranslation } from "@/i18n/context";

export default function ReservationPage() {
  const { t } = useTranslation();

  return (
    <>
      <Hero
        title={t.reservation.heroTitle}
        subtitle={t.reservation.heroSubtitle}
        imageSrc="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1920&q=80"
        fullHeight={false}
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              <SectionReveal>
                <ReservationForm />
              </SectionReveal>
            </div>

            {/* Sidebar */}
            <div>
              <SectionReveal delay={0.2}>
                <div className="bg-primary text-white p-8 mb-8">
                  <h3 className="font-heading text-2xl mb-6">{t.reservation.sidebarTitle}</h3>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs tracking-[0.15em] uppercase text-accent mb-2">{t.reservation.sidebarAddress}</h4>
                      <p className="text-white/70 text-sm">
                        12 Rue de la Paix<br />75002 Paris
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs tracking-[0.15em] uppercase text-accent mb-2">{t.reservation.sidebarHours}</h4>
                      <div className="text-white/70 text-sm space-y-1">
                        <p>{t.reservation.sidebarLunch}</p>
                        <p>{t.reservation.sidebarDinner}</p>
                        <p className="text-white/40">{t.reservation.sidebarClosed}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs tracking-[0.15em] uppercase text-accent mb-2">{t.reservation.sidebarPhone}</h4>
                      <a href="tel:+33142601234" className="text-white/70 text-sm hover:text-accent transition-colors">
                        +33 1 42 60 12 34
                      </a>
                    </div>

                    <div>
                      <h4 className="text-xs tracking-[0.15em] uppercase text-accent mb-2">{t.reservation.sidebarEmail}</h4>
                      <a href="mailto:reservation@maison-emile.fr" className="text-white/70 text-sm hover:text-accent transition-colors">
                        reservation@maison-emile.fr
                      </a>
                    </div>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal delay={0.3}>
                <div className="bg-primary/5 p-8">
                  <h3 className="font-heading text-xl text-primary mb-4">{t.reservation.goodToKnow}</h3>
                  <ul className="space-y-3 text-sm text-text-muted">
                    <li className="flex gap-2">
                      <span className="text-accent">·</span>
                      {t.reservation.tip1}
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accent">·</span>
                      {t.reservation.tip2}
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accent">·</span>
                      {t.reservation.tip3}
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accent">·</span>
                      {t.reservation.tip4}
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accent">·</span>
                      {t.reservation.tip5}
                    </li>
                  </ul>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
