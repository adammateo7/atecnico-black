"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BRAND_MARK } from "@/lib/assets";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 120], [0.6, 1]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        style={{ opacity: navOpacity }}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-700 ${
          scrolled
            ? "border-b border-white/5 bg-[#050505]/85 backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="group flex items-center gap-3">
            <Image
              src={BRAND_MARK}
              alt=""
              width={28}
              height={28}
              className="opacity-80 invert transition-opacity group-hover:opacity-100"
            />
            <span className="font-display text-lg tracking-[0.25em] text-white uppercase">
              {SITE.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] tracking-[0.2em] text-white/60 uppercase transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden border border-gold/40 px-6 py-2.5 text-[11px] tracking-[0.2em] text-gold uppercase transition-colors hover:bg-gold/10 lg:inline-block"
          >
            Consulta Privada
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            <span
              className={`h-px w-6 bg-white transition-all duration-300 ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-6 bg-white transition-all duration-300 ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </motion.header>

      <motion.div
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "auto" : "none" }}
        className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-xl lg:hidden"
      >
        <nav className="flex h-full flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-3xl tracking-wider text-white"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
          <motion.a
            href="#contacto"
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={menuOpen ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 border border-gold px-8 py-3 text-sm tracking-[0.2em] text-gold uppercase"
          >
            Consulta Privada
          </motion.a>
        </nav>
      </motion.div>
    </>
  );
}
