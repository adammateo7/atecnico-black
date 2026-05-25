"use client";

import Image from "next/image";
import { ASSETS } from "@/lib/assets";

const ITEMS = [
  "Schüco Certified",
  "Costa Blanca",
  "Aluminio Minimalista",
  "Cortinas de Cristal",
  "Pérgolas Bioclimáticas",
  "Automatización Premium",
  "Acristalamiento A+",
  "Reformas de Lujo",
];

export function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <section className="overflow-hidden border-y border-white/5 bg-[#080808] py-5">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="mx-8 flex items-center gap-8">
            <span className="text-[11px] tracking-[0.3em] text-white/30 uppercase">
              {item}
            </span>
            <Image
              src={ASSETS.window}
              alt=""
              width={16}
              height={16}
              className="opacity-20 invert"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
