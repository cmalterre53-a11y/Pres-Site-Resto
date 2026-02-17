"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/i18n/context";

type Step = 1 | 2 | 3;

export default function ReservationForm() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "2",
    service: "diner",
    name: "",
    email: "",
    phone: "",
    occasion: "",
    allergies: "",
    requests: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { t } = useTranslation();

  const update = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const guestsNum = parseInt(formData.guests);
    const personLabel = guestsNum > 1 ? t.reservation.personsSuffix : t.reservation.personSuffix;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <div className="text-accent text-5xl mb-6">✓</div>
        <h3 className="font-heading text-3xl text-primary mb-4">{t.reservation.confirmedTitle}</h3>
        <p className="text-text-muted max-w-md mx-auto mb-2">
          {t.reservation.confirmedMessage
            .replace("{name}", formData.name)
            .replace("{guests}", formData.guests)
            .replace("{s}", guestsNum > 1 ? "s" : "")
            .replace("{date}", formData.date)
            .replace("{time}", formData.time)}
        </p>
        <p className="text-text-muted text-sm">
          {t.reservation.confirmedEmail.replace("{email}", formData.email)}
        </p>
        <button
          onClick={() => { setSubmitted(false); setStep(1); setFormData({ date: "", time: "", guests: "2", service: "diner", name: "", email: "", phone: "", occasion: "", allergies: "", requests: "" }); }}
          className="mt-8 bg-primary hover:bg-primary/90 text-white px-8 py-3 text-sm tracking-[0.15em] uppercase transition-colors"
        >
          {t.reservation.newReservation}
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      {/* Steps indicator */}
      <div className="flex items-center justify-center gap-4 mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all ${
              s <= step ? "bg-accent text-white" : "bg-primary/10 text-text-muted"
            }`}>
              {s}
            </div>
            {s < 3 && <div className={`w-16 h-px ${s < step ? "bg-accent" : "bg-primary/10"}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="font-heading text-2xl text-primary text-center mb-8">{t.reservation.step1Title}</h3>

            {/* Service toggle */}
            <div className="flex gap-4 justify-center">
              {["dejeuner", "diner"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => update("service", s)}
                  className={`px-8 py-3 text-xs tracking-[0.2em] uppercase transition-all ${
                    formData.service === s
                      ? "bg-primary text-white"
                      : "bg-primary/5 text-primary hover:bg-primary/10"
                  }`}
                >
                  {s === "dejeuner" ? t.reservation.lunchLabel : t.reservation.dinnerLabel}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.dateLabel}</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => update("date", e.target.value)}
                  required
                  className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                />
              </div>
              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.timeLabel}</label>
                <select
                  value={formData.time}
                  onChange={(e) => update("time", e.target.value)}
                  required
                  className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                >
                  <option value="">{t.reservation.timePlaceholder}</option>
                  {formData.service === "dejeuner"
                    ? ["12:00", "12:15", "12:30", "12:45", "13:00", "13:15", "13:30"].map((time) => <option key={time} value={time}>{time}</option>)
                    : ["19:30", "19:45", "20:00", "20:15", "20:30", "20:45", "21:00", "21:15"].map((time) => <option key={time} value={time}>{time}</option>)
                  }
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.guestsLabel}</label>
              <div className="flex gap-2 flex-wrap">
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => update("guests", n)}
                    className={`w-12 h-12 text-sm transition-all ${
                      formData.guests === n
                        ? "bg-accent text-white"
                        : "bg-primary/5 text-primary hover:bg-primary/10"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={!formData.date || !formData.time}
                className="bg-accent hover:bg-accent-light disabled:opacity-40 disabled:cursor-not-allowed text-white px-10 py-3 text-sm tracking-[0.15em] uppercase transition-all"
              >
                {t.reservation.next}
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="font-heading text-2xl text-primary text-center mb-8">{t.reservation.step2Title}</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.fullNameLabel}</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => update("name", e.target.value)}
                  required
                  placeholder={t.reservation.fullNamePlaceholder}
                  className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                />
              </div>
              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.emailLabel}</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => update("email", e.target.value)}
                  required
                  placeholder={t.reservation.emailPlaceholder}
                  className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                />
              </div>
              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.phoneLabel}</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  required
                  placeholder={t.reservation.phonePlaceholder}
                  className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-primary hover:text-accent text-sm tracking-[0.15em] uppercase transition-colors"
              >
                {t.reservation.back}
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!formData.name || !formData.email || !formData.phone}
                className="bg-accent hover:bg-accent-light disabled:opacity-40 disabled:cursor-not-allowed text-white px-10 py-3 text-sm tracking-[0.15em] uppercase transition-all"
              >
                {t.reservation.next}
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="font-heading text-2xl text-primary text-center mb-8">{t.reservation.step3Title}</h3>

            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.occasionLabel}</label>
              <select
                value={formData.occasion}
                onChange={(e) => update("occasion", e.target.value)}
                className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
              >
                <option value="">{t.reservation.occasionNone}</option>
                <option value="anniversaire">{t.reservation.occasionBirthday}</option>
                <option value="romantique">{t.reservation.occasionRomantic}</option>
                <option value="affaires">{t.reservation.occasionBusiness}</option>
                <option value="celebration">{t.reservation.occasionCelebration}</option>
                <option value="autre">{t.reservation.occasionOther}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.allergiesLabel}</label>
              <input
                type="text"
                value={formData.allergies}
                onChange={(e) => update("allergies", e.target.value)}
                placeholder={t.reservation.allergiesPlaceholder}
                className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
              />
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-text-muted mb-2">{t.reservation.requestsLabel}</label>
              <textarea
                value={formData.requests}
                onChange={(e) => update("requests", e.target.value)}
                placeholder={t.reservation.requestsPlaceholder}
                rows={3}
                className="w-full border border-primary/20 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white resize-none"
              />
            </div>

            {/* Summary */}
            <div className="bg-primary/5 p-6 mt-8">
              <h4 className="text-xs tracking-[0.15em] uppercase text-accent mb-4">{t.reservation.summaryLabel}</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-text-muted">{t.reservation.summaryService}</span>
                <span>{formData.service === "dejeuner" ? t.reservation.lunchLabel : t.reservation.dinnerLabel}</span>
                <span className="text-text-muted">{t.reservation.summaryDate}</span>
                <span>{formData.date}</span>
                <span className="text-text-muted">{t.reservation.summaryTime}</span>
                <span>{formData.time}</span>
                <span className="text-text-muted">{t.reservation.summaryGuests}</span>
                <span>{formData.guests}</span>
                <span className="text-text-muted">{t.reservation.summaryName}</span>
                <span>{formData.name}</span>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-primary hover:text-accent text-sm tracking-[0.15em] uppercase transition-colors"
              >
                {t.reservation.back}
              </button>
              <button
                type="submit"
                className="bg-accent hover:bg-accent-light text-white px-10 py-3 text-sm tracking-[0.15em] uppercase transition-all"
              >
                {t.reservation.confirm}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
