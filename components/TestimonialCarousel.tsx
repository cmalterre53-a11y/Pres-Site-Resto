"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/i18n/context";

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const { t } = useTranslation();

  const testimonials = [
    { text: t.testimonials.t1Text, author: t.testimonials.t1Author, source: "Google", rating: 5 },
    { text: t.testimonials.t2Text, author: t.testimonials.t2Author, source: "TripAdvisor", rating: 5 },
    { text: t.testimonials.t3Text, author: t.testimonials.t3Author, source: "TheFork", rating: 5 },
    { text: t.testimonials.t4Text, author: t.testimonials.t4Author, source: "Google", rating: 5 },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="relative max-w-3xl mx-auto text-center px-4">
      <div className="font-accent text-6xl text-accent/30 mb-4">&ldquo;</div>
      <div className="min-h-[180px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-accent text-xl md:text-2xl text-text leading-relaxed italic mb-8">
              {testimonials[current].text}
            </p>
            <div>
              <p className="text-sm font-medium text-primary tracking-wider uppercase">
                {testimonials[current].author}
              </p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <span key={i} className="text-accent text-sm">★</span>
                  ))}
                </div>
                <span className="text-text-muted text-xs">— {testimonials[current].source}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-accent w-8" : "bg-text/20 hover:bg-text/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
