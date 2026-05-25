"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { SITE } from "@/lib/constants";

export function StickyCTA() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [400, 600], [0, 1]);
  const y = useTransform(scrollY, [400, 600], [20, 0]);

  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

  return (
    <>
      <motion.div
        style={{ opacity, y }}
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/5 bg-[#050505]/95 px-4 py-3 backdrop-blur-xl lg:hidden"
      >
        <div className="flex gap-3">
          <a
            href="#contacto"
            className="flex-1 bg-gold py-3.5 text-center text-[10px] tracking-[0.15em] text-[#050505] uppercase"
          >
            Consulta Privada
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 border border-[#25D366]/50 py-3.5 text-center text-[10px] tracking-[0.15em] text-[#25D366] uppercase"
          >
            WhatsApp
          </a>
        </div>
      </motion.div>

      <motion.a
        href="#contacto"
        style={{ opacity }}
        className="fixed bottom-8 left-8 z-40 hidden items-center gap-3 border border-gold/30 bg-[#050505]/90 px-6 py-3 backdrop-blur-xl transition-colors hover:border-gold lg:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
        <span className="text-[10px] tracking-[0.2em] text-gold uppercase">
          Consulta Privada
        </span>
      </motion.a>
    </>
  );
}
