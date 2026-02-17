"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/i18n/context";

interface MenuToggleProps {
  active: "dejeuner" | "diner";
  onChange: (value: "dejeuner" | "diner") => void;
}

export default function MenuToggle({ active, onChange }: MenuToggleProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-center gap-0 bg-primary/5 p-1 rounded-none">
      <button
        onClick={() => onChange("dejeuner")}
        className="relative px-8 py-3 text-xs tracking-[0.2em] uppercase transition-colors z-10"
      >
        {active === "dejeuner" && (
          <motion.div
            layoutId="menuToggle"
            className="absolute inset-0 bg-primary"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <span className={`relative z-10 ${active === "dejeuner" ? "text-white" : "text-primary"}`}>
          {t.carte.lunch}
        </span>
      </button>
      <button
        onClick={() => onChange("diner")}
        className="relative px-8 py-3 text-xs tracking-[0.2em] uppercase transition-colors z-10"
      >
        {active === "diner" && (
          <motion.div
            layoutId="menuToggle"
            className="absolute inset-0 bg-primary"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <span className={`relative z-10 ${active === "diner" ? "text-white" : "text-primary"}`}>
          {t.carte.dinner}
        </span>
      </button>
    </div>
  );
}
