"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ASSETS, type AssetKey } from "@/lib/assets";
import { SERVICES } from "@/lib/constants";

const ICON_MAP: Record<string, AssetKey> = {
  window: "window",
  globe: "globe",
  file: "file",
};

export function ServicesGrid() {
  return (
    <section id="servicios" className="relative py-32 lg:py-44">
      <div className="absolute top-0 left-1/2 h-24 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-gold/30" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-20 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-[11px] tracking-[0.35em] text-gold uppercase">
              Servicios
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
              Ingeniería de
              <span className="text-white/30"> espacios</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/40 lg:text-right">
            Ocho disciplinas. Un solo estándar de excelencia. Desde el primer
            boceto hasta la entrega de llaves.
          </p>
        </Reveal>

        <Stagger className="grid gap-px bg-white/5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <StaggerItem key={service.id}>
              <article
                className={`group relative flex h-full min-h-[320px] flex-col justify-between bg-[#0a0a0a] p-8 transition-colors duration-500 hover:bg-[#111111] ${
                  index === 0 || index === 7 ? "lg:col-span-2 lg:min-h-[380px]" : ""
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-gold/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-6 mb-8 opacity-30 transition-opacity duration-500 group-hover:opacity-60">
                    <Image
                      src={ASSETS[ICON_MAP[service.icon] ?? "window"]}
                      alt=""
                      width={32}
                      height={32}
                      className="invert"
                    />
                  </div>
                  <h3 className="font-display text-2xl text-white transition-colors group-hover:text-gold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[11px] tracking-[0.15em] text-gold/70 uppercase">
                    {service.subtitle}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-white/40 transition-colors group-hover:text-white/60">
                  {service.description}
                </p>
                <div className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
