"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ASSETS } from "@/lib/assets";
import { SITE } from "@/lib/constants";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="relative py-32 lg:py-44">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-5 lg:gap-24">
          <Reveal className="lg:col-span-2">
            <p className="mb-3 text-[11px] tracking-[0.35em] text-gold uppercase">
              Contacto
            </p>
            <h2 className="font-display text-4xl text-white md:text-5xl">
              Consulta
              <br />
              <span className="text-white/30">privada</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-white/40">
              Cuéntenos sobre su proyecto. Respondemos en menos de 24 horas
              con una propuesta personalizada.
            </p>

            <div className="mt-12 space-y-6">
              <ContactDetail label="Teléfono" value={SITE.phone} href={`tel:${SITE.phone}`} />
              <ContactDetail label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
              <ContactDetail label="Ubicación" value={SITE.location} />
            </div>

            <div className="mt-12 opacity-20">
              <Image src={ASSETS.file} alt="" width={48} height={48} className="invert" />
            </div>
          </Reveal>

          <Reveal delay={0.15} direction="left" className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[480px] flex-col items-center justify-center border border-gold/20 bg-[#0a0a0a] p-12 text-center"
              >
                <div className="mb-6 h-px w-12 bg-gold" />
                <h3 className="font-display text-2xl text-white">Mensaje recibido</h3>
                <p className="mt-4 max-w-sm text-sm text-white/40">
                  Gracias por confiar en A TÉCNICO. Nuestro equipo se pondrá en
                  contacto con usted muy pronto.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6 border border-white/5 bg-[#0a0a0a] p-8 md:p-12"
              >
                <div className="grid gap-6 md:grid-cols-2">
                  <Field label="Nombre" name="name" required />
                  <Field label="Apellidos" name="lastname" required />
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Teléfono" name="phone" type="tel" />
                </div>
                <Field label="Ubicación del proyecto" name="location" />
                <div>
                  <label className="mb-2 block text-[11px] tracking-[0.15em] text-white/50 uppercase">
                    Tipo de proyecto
                  </label>
                  <select
                    name="type"
                    className="w-full border border-white/10 bg-transparent px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-gold/50"
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-[#0a0a0a]">
                      Seleccionar...
                    </option>
                    <option className="bg-[#0a0a0a]">Villa de lujo</option>
                    <option className="bg-[#0a0a0a]">Reforma integral</option>
                    <option className="bg-[#0a0a0a]">Proyecto con arquitecto</option>
                    <option className="bg-[#0a0a0a]">Desarrollo inmobiliario</option>
                    <option className="bg-[#0a0a0a]">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-[11px] tracking-[0.15em] text-white/50 uppercase">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Describa su proyecto..."
                    className="w-full resize-none border border-white/10 bg-transparent px-4 py-3.5 text-sm text-white placeholder:text-white/20 outline-none transition-colors focus:border-gold/50"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.01 }}
                  whileTap={{ scale: loading ? 1 : 0.99 }}
                  className="w-full bg-gold py-4 text-[11px] tracking-[0.2em] text-[#050505] uppercase transition-opacity disabled:opacity-60"
                >
                  {loading ? "Enviando..." : "Enviar Consulta"}
                </motion.button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-[11px] tracking-[0.15em] text-white/50 uppercase">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full border border-white/10 bg-transparent px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-gold/50"
      />
    </div>
  );
}

function ContactDetail({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <p className="text-[10px] tracking-[0.2em] text-gold/60 uppercase">{label}</p>
      <p className="mt-1 text-sm text-white/70">{value}</p>
    </>
  );

  if (href) {
    return (
      <a href={href} className="block transition-colors hover:text-gold">
        {content}
      </a>
    );
  }

  return <div>{content}</div>;
}
