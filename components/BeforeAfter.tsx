"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ASSETS } from "@/lib/assets";
import { PROJECTS } from "@/lib/constants";

export function BeforeAfter() {
  return (
    <section id="proyectos" className="relative overflow-hidden py-32 lg:py-44">
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="relative h-full w-full">
          <Image
            src={ASSETS.vercel}
            alt=""
            fill
            className="object-cover invert"
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-20 text-center">
          <p className="mb-3 text-[11px] tracking-[0.35em] text-gold uppercase">
            Proyectos
          </p>
          <h2 className="font-display text-4xl text-white md:text-5xl lg:text-6xl">
            Antes & <span className="text-gold">Después</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm text-white/40">
            Transformaciones reales en villas de la Costa Blanca. Arrastra para
            comparar.
          </p>
        </Reveal>

        <div className="space-y-16">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <ProjectSlider project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

type Project = (typeof PROJECTS)[number];

function ProjectSlider({ project, index }: { project: Project; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const dragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updatePosition(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div className="group">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-[10px] tracking-widest text-gold/50">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-1 font-display text-2xl text-white md:text-3xl">
            {project.title}
          </h3>
        </div>
        <p className="text-sm text-white/40">{project.location}</p>
      </div>

      <div
        ref={containerRef}
        className="relative aspect-[16/9] cursor-ew-resize overflow-hidden md:aspect-[21/9]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {/* Before */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.accent}`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src={ASSETS.window}
              alt=""
              width={200}
              height={200}
              className="opacity-10 invert"
            />
          </div>
          <span className="absolute bottom-6 left-6 text-[11px] tracking-[0.2em] text-white/50 uppercase">
            {project.beforeLabel}
          </span>
        </div>

        {/* After */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.accentAfter}`}
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src={ASSETS.next}
              alt=""
              width={200}
              height={200}
              className="opacity-10 invert"
            />
          </div>
          <span className="absolute right-6 bottom-6 text-[11px] tracking-[0.2em] text-gold/70 uppercase">
            {project.afterLabel}
          </span>
        </div>

        {/* Divider */}
        <div
          className="absolute top-0 bottom-0 z-10 w-px bg-gold shadow-[0_0_20px_rgba(201,169,98,0.5)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-[#050505]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 4L2 8L6 12M10 4L14 8L10 12"
                stroke="#C9A962"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
