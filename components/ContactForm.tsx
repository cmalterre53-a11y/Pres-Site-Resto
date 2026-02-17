"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "@/i18n/context";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useTranslation();

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <div className="text-accent text-4xl mb-4">✓</div>
        <h3 className="font-heading text-2xl text-primary mb-2">{t.contact.sentTitle}</h3>
        <p className="text-text-muted">{t.contact.sentMessage}</p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.contact.formName}</label>
          <input
            type="text"
            required
            placeholder={t.contact.formNamePlaceholder}
            className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
          />
        </div>
        <div>
          <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.contact.formEmail}</label>
          <input
            type="email"
            required
            placeholder={t.contact.formEmailPlaceholder}
            className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.contact.formPhone}</label>
        <input
          type="tel"
          placeholder={t.contact.formPhonePlaceholder}
          className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
        />
      </div>
      <div>
        <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.contact.formSubject}</label>
        <select className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white">
          <option value="general">{t.contact.subjectGeneral}</option>
          <option value="reservation">{t.contact.subjectReservation}</option>
          <option value="evenement">{t.contact.subjectEvent}</option>
          <option value="presse">{t.contact.subjectPress}</option>
          <option value="autre">{t.contact.subjectOther}</option>
        </select>
      </div>
      <div>
        <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.contact.formMessage}</label>
        <textarea
          required
          rows={5}
          placeholder={t.contact.formMessagePlaceholder}
          className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white resize-none"
        />
      </div>
      <button
        type="submit"
        className="bg-accent hover:bg-accent-light text-white px-10 py-3 text-sm tracking-[0.15em] uppercase transition-all w-full md:w-auto"
      >
        {t.contact.send}
      </button>
    </form>
  );
}
