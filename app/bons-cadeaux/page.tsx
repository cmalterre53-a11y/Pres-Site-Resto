"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import SectionReveal from "@/components/SectionReveal";
import { useTranslation } from "@/i18n/context";

export default function BonsCadeauxPage() {
  const { t } = useTranslation();

  const giftCards = [
    {
      title: t.bonsCadeaux.lunchTitle,
      description: t.bonsCadeaux.lunchDesc,
      price: "48€",
      includes: [t.bonsCadeaux.lunchInc1, t.bonsCadeaux.lunchInc2, t.bonsCadeaux.lunchInc3],
      color: "bg-white",
    },
    {
      title: t.bonsCadeaux.tastingTitle,
      description: t.bonsCadeaux.tastingDesc,
      price: "145€",
      includes: [t.bonsCadeaux.tastingInc1, t.bonsCadeaux.tastingInc2, t.bonsCadeaux.tastingInc3],
      popular: true,
      color: "bg-primary",
    },
    {
      title: t.bonsCadeaux.dinnerForTwoTitle,
      description: t.bonsCadeaux.dinnerForTwoDesc,
      price: "420€",
      includes: [t.bonsCadeaux.dinnerForTwoInc1, t.bonsCadeaux.dinnerForTwoInc2, t.bonsCadeaux.dinnerForTwoInc3],
      color: "bg-white",
    },
    {
      title: t.bonsCadeaux.freeAmountTitle,
      description: t.bonsCadeaux.freeAmountDesc,
      price: t.bonsCadeaux.freeAmountPrice,
      includes: [t.bonsCadeaux.freeAmountInc1, t.bonsCadeaux.freeAmountInc2, t.bonsCadeaux.freeAmountInc3],
      color: "bg-white",
    },
  ];

  return (
    <>
      <Hero
        title={t.bonsCadeaux.heroTitle}
        subtitle={t.bonsCadeaux.heroSubtitle}
        imageSrc="https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=1920&q=80"
        fullHeight={false}
      />

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.bonsCadeaux.offerLabel}</span>
              <h2 className="font-heading text-4xl lg:text-5xl text-primary mb-6">
                {t.bonsCadeaux.perfectGift}
              </h2>
              <p className="text-text-muted leading-relaxed">
                {t.bonsCadeaux.description}
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {giftCards.map((card, i) => (
              <SectionReveal key={card.title} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className={`relative ${card.color} ${
                    card.popular ? "text-white" : "text-text"
                  } border ${card.popular ? "border-accent" : "border-primary/10"} p-8 h-full flex flex-col`}
                >
                  {card.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-accent text-white text-[10px] tracking-[0.2em] uppercase px-4 py-1">
                        {t.bonsCadeaux.popular}
                      </span>
                    </div>
                  )}
                  <h3 className={`font-heading text-2xl mb-3 ${card.popular ? "text-white" : "text-primary"}`}>
                    {card.title}
                  </h3>
                  <p className={`text-sm mb-6 leading-relaxed ${card.popular ? "text-white/70" : "text-text-muted"}`}>
                    {card.description}
                  </p>
                  <p className={`font-accent text-3xl mb-6 ${card.popular ? "text-accent" : "text-accent"}`}>
                    {card.price}
                  </p>
                  <ul className="space-y-2 mb-8 flex-1">
                    {card.includes.map((item) => (
                      <li key={item} className={`text-sm flex gap-2 ${card.popular ? "text-white/60" : "text-text-muted"}`}>
                        <span className="text-accent">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 text-xs tracking-[0.2em] uppercase transition-all ${
                    card.popular
                      ? "bg-accent hover:bg-accent-light text-white"
                      : "border border-primary hover:bg-primary hover:text-white text-primary"
                  }`}>
                    {t.bonsCadeaux.order}
                  </button>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal>
            <div className="text-center mt-16 bg-primary/5 p-10 max-w-2xl mx-auto">
              <h3 className="font-heading text-xl text-primary mb-3">{t.bonsCadeaux.deliveryTitle}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-text-muted">
                <div>
                  <p className="text-accent font-medium mb-1">{t.bonsCadeaux.shippingTitle}</p>
                  <p>{t.bonsCadeaux.shippingDesc}</p>
                </div>
                <div>
                  <p className="text-accent font-medium mb-1">{t.bonsCadeaux.validityTitle}</p>
                  <p>{t.bonsCadeaux.validityDesc}</p>
                </div>
                <div>
                  <p className="text-accent font-medium mb-1">{t.bonsCadeaux.customTitle}</p>
                  <p>{t.bonsCadeaux.customDesc}</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
