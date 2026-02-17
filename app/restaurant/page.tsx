"use client";

import Image from "next/image";
import Hero from "@/components/Hero";
import SectionReveal from "@/components/SectionReveal";
import Gallery from "@/components/Gallery";
import { useTranslation } from "@/i18n/context";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", alt: "Salle principale" },
  { src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80", alt: "Table dressée" },
  { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80", alt: "Bar" },
  { src: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=800&q=80", alt: "Détail décoration" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", alt: "Plat dressé" },
  { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80", alt: "Ambiance soirée" },
];

export default function RestaurantPage() {
  const { t } = useTranslation();

  const distinctions = [
    { title: "1 Étoile", source: "Guide Michelin", year: "2023" },
    { title: "4 Toques", source: "Gault & Millau", year: "2024" },
    { title: "Top 50", source: "La Liste", year: "2024" },
    { title: "Prix d'excellence", source: "Pudlo Paris", year: "2023" },
  ];

  return (
    <>
      <Hero
        title={t.restaurant.heroTitle}
        subtitle={t.restaurant.heroSubtitle}
        imageSrc="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
        fullHeight={false}
      />

      {/* Notre Histoire */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80"
                  alt="Façade de Maison Émile"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.restaurant.historyLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-8 leading-tight">
                {t.restaurant.historyTitle}
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                {t.restaurant.historyP1}
              </p>
              <p className="text-text-muted leading-relaxed mb-6">
                {t.restaurant.historyP2}
              </p>
              <p className="text-text-muted leading-relaxed">
                {t.restaurant.historyP3}
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Le Chef */}
      <section className="py-24 lg:py-32 bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.restaurant.chefLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-white mb-8 leading-tight">
                {t.restaurant.chefName}
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                {t.restaurant.chefP1}
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                {t.restaurant.chefP2}
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                &ldquo;{t.restaurant.chefQuote}&rdquo;
              </p>
              <p className="font-accent text-accent italic text-lg">{t.restaurant.chefAttribution}</p>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
                  alt="Chef Émile Beaumont"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* La Salle - Gallery */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.restaurant.spaceLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-4">{t.restaurant.spaceTitle}</h2>
              <p className="font-accent text-lg text-text-muted italic max-w-2xl mx-auto">
                {t.restaurant.spaceSubtitle}
              </p>
            </div>
          </SectionReveal>
          <Gallery images={galleryImages} columns={3} />
        </div>
      </section>

      {/* Distinctions */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.restaurant.recognitionLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-4">{t.restaurant.recognitionTitle}</h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {distinctions.map((d, i) => (
              <SectionReveal key={d.title} delay={i * 0.15}>
                <div className="text-center p-8 bg-white border border-primary/5 hover:border-accent/30 transition-colors">
                  <p className="font-heading text-3xl text-accent mb-2">{d.title}</p>
                  <p className="text-sm text-primary font-medium tracking-wider uppercase mb-1">{d.source}</p>
                  <p className="text-xs text-text-muted">{d.year}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
