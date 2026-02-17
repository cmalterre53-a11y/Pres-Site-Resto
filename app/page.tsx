"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import SectionReveal from "@/components/SectionReveal";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { getPlatsSignature } from "@/data/menu";
import { useTranslation } from "@/i18n/context";

const instagramImages = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80", alt: "Plat gastronomique" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80", alt: "Salle du restaurant" },
  { src: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=400&q=80", alt: "Dessert" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80", alt: "Fruits de mer" },
  { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&q=80", alt: "Ambiance" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80", alt: "Cuisine" },
];

export default function Home() {
  const { t } = useTranslation();
  const platsSignature = getPlatsSignature(t.menu);

  return (
    <>
      {/* Hero */}
      <Hero
        title={t.home.heroTitle}
        subtitle={t.home.heroSubtitle}
        imageSrc="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80"
        ctaText={t.home.heroCta}
      />

      {/* Présentation */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.home.welcomeLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-8 leading-tight">
                {t.home.welcomeTitle}
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                {t.home.welcomeP1}
              </p>
              <p className="text-text-muted leading-relaxed mb-8">
                {t.home.welcomeP2}
              </p>
              <Link
                href="/restaurant"
                className="text-accent hover:text-accent-light text-sm tracking-[0.2em] uppercase transition-colors inline-flex items-center gap-2"
              >
                {t.home.discoverHistory}
                <span>→</span>
              </Link>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80"
                  alt="Intérieur de Maison Émile"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Plats signature */}
      <section className="py-24 lg:py-32 bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.home.carteLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-white mb-4">{t.home.signatureDishesTitle}</h2>
              <p className="font-accent text-lg text-white/60 italic">
                {t.home.signatureDishesSubtitle}
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {platsSignature.map((plat, i) => (
              <SectionReveal key={plat.name} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden mb-6">
                    <Image
                      src={plat.image}
                      alt={plat.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>
                  <h3 className="font-accent text-xl text-white mb-2 group-hover:text-accent transition-colors">
                    {plat.name}
                  </h3>
                  <p className="text-white/50 text-sm mb-2">{plat.description}</p>
                  <span className="text-accent font-accent text-lg">{plat.price}</span>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal>
            <div className="text-center mt-16">
              <Link
                href="/carte"
                className="inline-block border border-accent text-accent hover:bg-accent hover:text-white px-10 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-300"
              >
                {t.home.viewFullMenu}
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.home.testimonialsLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-4">{t.home.testimonialsTitle}</h2>
            </div>
          </SectionReveal>
          <SectionReveal>
            <TestimonialCarousel />
          </SectionReveal>
        </div>
      </section>

      {/* Instagram Grid */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.home.followUsLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-4">{t.home.followUsTitle}</h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {instagramImages.map((img, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <a href="#" className="block relative aspect-square overflow-hidden group">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 16vw"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-lg">♥</span>
                  </div>
                </a>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Réservation */}
      <section className="relative py-32 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=80"
          alt="Ambiance"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center px-6">
          <SectionReveal>
            <h2 className="font-heading text-4xl lg:text-5xl text-white mb-6">
              {t.home.ctaTitle}
            </h2>
            <p className="font-accent text-xl text-white/70 italic mb-10 max-w-xl mx-auto">
              {t.home.ctaSubtitle}
            </p>
            <Link
              href="/reservation"
              className="inline-block bg-accent hover:bg-accent-light text-white px-12 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105"
            >
              {t.home.ctaCta}
            </Link>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
