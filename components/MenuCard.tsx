"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/i18n/context";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  signature?: boolean;
  supplement?: string;
}

export default function MenuCard({ name, description, price, signature, supplement }: MenuCardProps) {
  const { t } = useTranslation();

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="group py-6 border-b border-text/10 last:border-b-0"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-accent text-xl lg:text-2xl text-primary group-hover:text-accent transition-colors">
              {name}
            </h3>
            {signature && (
              <span className="text-[10px] tracking-[0.15em] uppercase bg-accent text-white px-2 py-0.5">
                {t.menu.signatureBadge}
              </span>
            )}
          </div>
          <p className="text-text-muted text-sm leading-relaxed max-w-lg">
            {description}
          </p>
          {supplement && (
            <p className="text-accent text-xs mt-1 italic">{supplement}</p>
          )}
        </div>
        <span className="font-accent text-xl text-accent whitespace-nowrap">{price}</span>
      </div>
    </motion.div>
  );
}
