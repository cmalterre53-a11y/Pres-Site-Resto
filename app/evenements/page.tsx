"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import SectionReveal from "@/components/SectionReveal";
import Gallery from "@/components/Gallery";
import { useTranslation } from "@/i18n/context";

const eventGallery = [
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80", alt: "Événement 1" },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80", alt: "Événement 2" },
  { src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80", alt: "Événement 3" },
  { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80", alt: "Événement 4" },
];

export default function EvenementsPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const { t } = useTranslation();

  const eventTypes = [
    {
      title: t.evenements.birthdayTitle,
      description: t.evenements.birthdayDesc,
      capacity: t.evenements.birthdayCapacity,
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
      icon: "🎂",
    },
    {
      title: t.evenements.weddingTitle,
      description: t.evenements.weddingDesc,
      capacity: t.evenements.weddingCapacity,
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
      icon: "💍",
    },
    {
      title: t.evenements.corporateTitle,
      description: t.evenements.corporateDesc,
      capacity: t.evenements.corporateCapacity,
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
      icon: "🏢",
    },
    {
      title: t.evenements.privateTitle,
      description: t.evenements.privateDesc,
      capacity: t.evenements.privateCapacity,
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80",
      icon: "✨",
    },
  ];

  const formules = [
    { name: t.evenements.cocktailName, description: t.evenements.cocktailDesc, price: t.evenements.cocktailPrice },
    { name: t.evenements.dinnerName, description: t.evenements.dinnerDesc, price: t.evenements.dinnerPrice },
    { name: t.evenements.carteBlancheName, description: t.evenements.carteBlancheDesc, price: t.evenements.carteBlanchePrice },
  ];

  return (
    <>
      <Hero
        title={t.evenements.heroTitle}
        subtitle={t.evenements.heroSubtitle}
        imageSrc="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&q=80"
        fullHeight={false}
      />

      {/* Types d'événements */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.evenements.servicesLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-4">{t.evenements.typesTitle}</h2>
              <p className="font-accent text-lg text-text-muted italic max-w-2xl mx-auto">
                {t.evenements.typesSubtitle}
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {eventTypes.map((event, i) => (
              <SectionReveal key={event.title} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden bg-white border border-primary/5 hover:border-accent/20 transition-all"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                    <span className="absolute bottom-4 left-6 text-3xl">{event.icon}</span>
                  </div>
                  <div className="p-8">
                    <h3 className="font-heading text-2xl text-primary mb-3">{event.title}</h3>
                    <p className="text-text-muted text-sm leading-relaxed mb-4">{event.description}</p>
                    <p className="text-accent text-xs tracking-[0.15em] uppercase">
                      {t.evenements.capacityLabel} : {event.capacity}
                    </p>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Formules */}
      <section className="py-24 lg:py-32 bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.evenements.formulasLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-white mb-4">{t.evenements.formulasTitle}</h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {formules.map((f, i) => (
              <SectionReveal key={f.name} delay={i * 0.15}>
                <div className="border border-white/10 p-10 text-center hover:border-accent/40 transition-colors">
                  <h3 className="font-heading text-2xl text-white mb-3">{f.name}</h3>
                  <p className="text-white/60 text-sm mb-6">{f.description}</p>
                  <p className="font-accent text-xl text-accent">{f.price}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.evenements.galleryLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-4">{t.evenements.galleryTitle}</h2>
            </div>
          </SectionReveal>
          <Gallery images={eventGallery} columns={2} />
        </div>
      </section>

      {/* Formulaire de demande */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="max-w-3xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-12">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.evenements.requestLabel}</span>
              <h2 className="font-heading text-4xl text-primary mb-4">{t.evenements.requestTitle}</h2>
              <p className="text-text-muted">
                {t.evenements.requestSubtitle}
              </p>
            </div>
          </SectionReveal>

          {formSubmitted ? (
            <SectionReveal>
              <div className="text-center py-12">
                <div className="text-accent text-5xl mb-6">✓</div>
                <h3 className="font-heading text-3xl text-primary mb-4">{t.evenements.formSuccessTitle}</h3>
                <p className="text-text-muted">{t.evenements.formSuccessMessage}</p>
              </div>
            </SectionReveal>
          ) : (
            <SectionReveal>
              <form
                onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.evenements.formName}</label>
                    <input
                      type="text"
                      required
                      className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.evenements.formEmail}</label>
                    <input
                      type="email"
                      required
                      className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.evenements.formPhone}</label>
                    <input
                      type="tel"
                      required
                      className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.evenements.formEventType}</label>
                    <select className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white">
                      <option>{t.evenements.eventBirthday}</option>
                      <option>{t.evenements.eventWedding}</option>
                      <option>{t.evenements.eventCorporate}</option>
                      <option>{t.evenements.eventPrivate}</option>
                      <option>{t.evenements.eventOther}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.evenements.formDate}</label>
                    <input
                      type="date"
                      className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.evenements.formGuests}</label>
                    <input
                      type="number"
                      min="2"
                      max="80"
                      placeholder={t.evenements.formGuestsPlaceholder}
                      className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.evenements.formProject}</label>
                  <textarea
                    required
                    rows={5}
                    placeholder={t.evenements.formProjectPlaceholder}
                    className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white resize-none"
                  />
                </div>
                <div className="text-center">
                  <button
                    type="submit"
                    className="bg-accent hover:bg-accent-light text-white px-12 py-4 text-sm tracking-[0.2em] uppercase transition-all"
                  >
                    {t.evenements.formSubmit}
                  </button>
                </div>
              </form>
            </SectionReveal>
          )}
        </div>
      </section>
    </>
  );
}
