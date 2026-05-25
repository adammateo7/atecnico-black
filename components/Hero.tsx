"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ASSETS } from "@/lib/assets";
import { SITE } from "@/lib/constants";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0.3]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.08]);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111111] to-[#050505]"
        />
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(201,169,98,0.12)_0%,transparent_55%)]"
        />
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(56,189,248,0.06)_0%,transparent_50%)]"
        />

        <div className="absolute inset-0 opacity-[0.04]">
          <motion.div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(201,169,98,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,98,0.5) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03]">
          <Image src={ASSETS.window} alt="" width={800} height={800} className="invert" />
        </div>

        <div className="absolute top-20 right-[10%] opacity-[0.06] max-lg:hidden">
          <Image src={ASSETS.globe} alt="" width={400} height={400} className="invert" />
        </div>
      </motion.div>

      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-20 mix-blend-luminosity"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
        />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 lg:px-10 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-7xl"
        >
          <p className="mb-4 text-[11px] tracking-[0.35em] text-gold uppercase">
            {SITE.location}
          </p>
          <h1 className="max-w-4xl font-display text-5xl leading-[1.05] font-light tracking-tight text-white md:text-7xl lg:text-8xl">
            Arquitectura
            <br />
            <span className="text-white/40">sin</span>{" "}
            <span className="text-gold">compromisos</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/50 md:text-lg">
            Sistemas de aluminio, cristal y automatización para las villas más
            exclusivas de la Costa Blanca. Precisión suiza. Visión mediterránea.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#contacto"
              className="group relative overflow-hidden bg-gold px-8 py-4 text-[11px] tracking-[0.2em] text-[#050505] uppercase"
            >
              <span className="relative z-10">Solicitar Consulta</span>
              <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 group-hover:translate-y-0" />
            </a>
            <a
              href="#servicios"
              className="border border-white/20 px-8 py-4 text-[11px] tracking-[0.2em] text-white/70 uppercase transition-colors hover:border-gold/50 hover:text-gold"
            >
              Explorar Servicios
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase">
              Scroll
            </span>
            <div className="h-8 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
}
