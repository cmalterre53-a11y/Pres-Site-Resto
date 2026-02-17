"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";
import SectionReveal from "@/components/SectionReveal";
import MenuCard from "@/components/MenuCard";
import MenuToggle from "@/components/MenuToggle";
import {
  getDinerEntrees, getDinerPlats, getDinerDesserts, getDinerFromages, getDinerAccompagnements, getDinerSupplements,
  getDejeunerFormules, getDejeunerEntrees, getDejeunerPlats, getDejeunerDesserts,
  getMenuDegustation, getAccordVins,
} from "@/data/menu";
import { useTranslation } from "@/i18n/context";

export default function CartePage() {
  const [service, setService] = useState<"dejeuner" | "diner">("diner");
  const { t } = useTranslation();

  const dinerEntrees = getDinerEntrees(t.menu);
  const dinerPlats = getDinerPlats(t.menu);
  const dinerDesserts = getDinerDesserts(t.menu);
  const dinerFromages = getDinerFromages(t.menu);
  const dinerAccompagnements = getDinerAccompagnements(t.menu);
  const dinerSupplements = getDinerSupplements(t.menu);
  const dejeunerFormules = getDejeunerFormules(t.menu);
  const dejeunerEntrees = getDejeunerEntrees(t.menu);
  const dejeunerPlats = getDejeunerPlats(t.menu);
  const dejeunerDesserts = getDejeunerDesserts(t.menu);
  const menuDegustation = getMenuDegustation(t.menu);
  const accordVins = getAccordVins(t.menu);

  return (
    <>
      <Hero
        title={t.carte.heroTitle}
        subtitle={t.carte.heroSubtitle}
        imageSrc="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
        fullHeight={false}
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6">
          {/* Toggle */}
          <SectionReveal>
            <div className="flex justify-center mb-16">
              <MenuToggle active={service} onChange={setService} />
            </div>
          </SectionReveal>

          <AnimatePresence mode="wait">
            {service === "diner" ? (
              <motion.div
                key="diner"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Menu Dégustation - mis en avant */}
                <SectionReveal>
                  <div className="bg-primary text-white p-10 lg:p-16 mb-20 text-center">
                    <span className="text-xs tracking-[0.3em] uppercase text-accent mb-4 block">{t.carte.tastingMenuLabel}</span>
                    <h2 className="font-heading text-4xl lg:text-5xl mb-4">{menuDegustation.title}</h2>
                    <p className="font-accent text-lg text-white/70 italic mb-8 max-w-2xl mx-auto">
                      {menuDegustation.description}
                    </p>
                    <div className="space-y-2 mb-8">
                      {menuDegustation.items.map((item, i) => (
                        <p key={i} className="font-accent text-white/80 text-lg">{item}</p>
                      ))}
                    </div>
                    <p className="font-accent text-3xl text-accent">{menuDegustation.price}</p>
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <p className="text-sm text-white/50">
                        {accordVins.title} — {accordVins.price}
                      </p>
                      <p className="text-xs text-white/40 mt-1">{accordVins.description}</p>
                    </div>
                  </div>
                </SectionReveal>

                {/* Entrées */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.starters}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dinerEntrees.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>

                {/* Plats */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.mains}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dinerPlats.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>

                {/* Desserts */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.desserts}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dinerDesserts.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>

                {/* Fromages */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.cheeses}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dinerFromages.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>

                {/* Accompagnements */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.sides}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dinerAccompagnements.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>

                {/* Suppléments */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.supplements}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dinerSupplements.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>
              </motion.div>
            ) : (
              <motion.div
                key="dejeuner"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Formules */}
                <SectionReveal>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                    {dejeunerFormules.map((formule) => (
                      <div key={formule.title} className="bg-primary/5 p-8 text-center">
                        <h3 className="font-heading text-2xl text-primary mb-2">{formule.title}</h3>
                        <p className="text-text-muted text-sm mb-4">{formule.description}</p>
                        <p className="font-accent text-3xl text-accent">{formule.price}</p>
                      </div>
                    ))}
                  </div>
                </SectionReveal>

                {/* Entrées */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.starters}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dejeunerEntrees.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>

                {/* Plats */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.mains}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dejeunerPlats.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>

                {/* Desserts */}
                <SectionReveal>
                  <div className="mb-16">
                    <h2 className="font-heading text-3xl text-primary mb-2">{t.carte.desserts}</h2>
                    <div className="w-16 h-px bg-accent mb-8" />
                    {dejeunerDesserts.map((item) => (
                      <MenuCard key={item.name} {...item} />
                    ))}
                  </div>
                </SectionReveal>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Note */}
          <SectionReveal>
            <div className="text-center mt-12 pt-12 border-t border-primary/10">
              <p className="text-text-muted text-sm italic">
                {t.carte.priceNote}
                <br />
                {t.carte.allergyNote}
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
