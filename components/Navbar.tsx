"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/i18n/context";
import type { Language } from "@/i18n/types";

const languages: { code: Language; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { lang, setLang, t } = useTranslation();

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/carte", label: t.nav.carte },
    { href: "/restaurant", label: t.nav.restaurant },
    { href: "/evenements", label: t.nav.events },
    { href: "/bons-cadeaux", label: t.nav.giftCards },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-primary/95 backdrop-blur-md shadow-lg py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Desktop nav links - left */}
          <div className="hidden lg:flex items-center gap-8 flex-1">
            {navLinks.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                  pathname === link.href
                    ? "text-accent"
                    : "text-white/80 hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo center */}
          <Link href="/" className="flex-shrink-0 text-center">
            <span className="font-heading text-2xl lg:text-3xl text-white tracking-wider">
              Maison Émile
            </span>
          </Link>

          {/* Desktop nav links - right */}
          <div className="hidden lg:flex items-center gap-8 flex-1 justify-end">
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                  pathname === link.href
                    ? "text-accent"
                    : "text-white/80 hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Language dropdown */}
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="text-xs tracking-[0.15em] text-white/70 hover:text-white transition-colors flex items-center gap-1"
              >
                {lang.toUpperCase()}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" className={`transition-transform ${langOpen ? "rotate-180" : ""}`}>
                  <path d="M2 4L5 7L8 4" />
                </svg>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 bg-primary/95 backdrop-blur-md border border-white/10 py-1 min-w-[48px]"
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { setLang(l.code); setLangOpen(false); }}
                        className={`block w-full px-4 py-1.5 text-xs tracking-[0.15em] text-left transition-colors ${
                          lang === l.code ? "text-accent" : "text-white/70 hover:text-white"
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/reservation"
              className="bg-accent hover:bg-accent-light text-white px-6 py-2.5 text-xs tracking-[0.2em] uppercase transition-all duration-300"
            >
              {t.nav.reserve}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <motion.span
                animate={isMobileOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-full bg-white"
              />
              <motion.span
                animate={isMobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-0.5 w-full bg-white"
              />
              <motion.span
                animate={isMobileOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-full bg-white"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-primary flex flex-col items-center justify-center gap-8"
          >
            {/* Mobile language switcher */}
            <div className="absolute top-24 flex gap-4">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`text-xs tracking-[0.15em] transition-colors ${
                    lang === l.code ? "text-accent" : "text-white/50 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={link.href}
                  className={`font-heading text-2xl tracking-wider transition-colors ${
                    pathname === link.href ? "text-accent" : "text-white hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.6 }}
            >
              <Link
                href="/reservation"
                className="mt-4 bg-accent hover:bg-accent-light text-white px-10 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-300"
              >
                {t.nav.reserveTable}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
