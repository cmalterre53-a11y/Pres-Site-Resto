"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle?: string;
  imageSrc: string;
  ctaText?: string;
  ctaHref?: string;
  overlay?: boolean;
  fullHeight?: boolean;
}

export default function Hero({
  title,
  subtitle,
  imageSrc,
  ctaText,
  ctaHref = "/reservation",
  overlay = true,
  fullHeight = true,
}: HeroProps) {
  return (
    <section className={`relative ${fullHeight ? "h-screen" : "h-[70vh]"} flex items-center justify-center overflow-hidden`}>
      <Image
        src={imageSrc}
        alt={title}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      {overlay && (
        <div className="absolute inset-0 bg-primary/60" />
      )}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold tracking-wide mb-6"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-accent text-xl md:text-2xl lg:text-3xl text-white/90 mb-10 italic"
          >
            {subtitle}
          </motion.p>
        )}
        {ctaText && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link
              href={ctaHref}
              className="inline-block bg-accent hover:bg-accent-light text-white px-10 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105"
            >
              {ctaText}
            </Link>
          </motion.div>
        )}
      </div>
      {fullHeight && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-white/60 rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 bg-white/80 rounded-full" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
