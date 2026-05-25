"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ASSETS } from "@/lib/assets";
import { CLIENTS } from "@/lib/constants";

export function Philosophy() {
  return (
    <section id="filosofia" className="relative py-32 lg:py-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="mb-3 text-[11px] tracking-[0.35em] text-gold uppercase">
              Filosofía
            </p>
            <h2 className="font-display text-4xl leading-tight text-white md:text-5xl">
              Donde la precisión
              <br />
              <span className="text-gold">encuentra el mar</span>
            </h2>
            <p className="mt-8 text-base leading-relaxed text-white/45">
              En A TÉCNICO no instalamos productos — diseñamos experiencias
              arquitectónicas. Cada proyecto en la Costa Blanca es una
              colaboración con arquitectos, interioristas y propietarios que
              comparten nuestra obsesión por la perfección.
            </p>
            <p className="mt-6 text-base leading-relaxed text-white/45">
              Trabajamos con sistemas Schüco y las mejores marcas europeas.
              Nuestro equipo bilingüe acompaña a clientes internacionales en
              cada fase del proyecto.
            </p>
          </Reveal>

          <Reveal delay={0.2} direction="left">
            <div className="relative aspect-square overflow-hidden border border-white/5 bg-[#0a0a0a]">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={ASSETS.globe}
                  alt=""
                  width={280}
                  height={280}
                  className="opacity-20 invert"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 border-t border-white/5 bg-[#050505]/80 p-8 backdrop-blur-sm">
                <p className="font-display text-3xl text-white">15+</p>
                <p className="mt-1 text-sm text-white/40">
                  Años transformando villas en la Costa Blanca
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-24 grid gap-px bg-white/5 md:grid-cols-2 lg:grid-cols-4">
          {CLIENTS.map((client) => (
            <StaggerItem key={client.title}>
              <div className="group bg-[#0a0a0a] p-8 transition-colors hover:bg-[#111111]">
                <div className="mb-6 h-px w-8 bg-gold/50 transition-all group-hover:w-16" />
                <h3 className="font-display text-xl text-white">{client.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/40">
                  {client.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
