import Image from "next/image";
import Link from "next/link";
import { ASSETS, BRAND_MARK } from "@/lib/assets";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#030303] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-3 lg:gap-16">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={BRAND_MARK}
                alt=""
                width={24}
                height={24}
                className="invert opacity-70"
              />
              <span className="font-display text-sm tracking-[0.25em] text-white uppercase">
                {SITE.name}
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/35">
              Sistemas de aluminio, cristal y automatización para la
              arquitectura de lujo en la Costa Blanca.
            </p>
          </div>

          <div>
            <p className="mb-4 text-[10px] tracking-[0.2em] text-gold/60 uppercase">
              Navegación
            </p>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/40 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-4 text-[10px] tracking-[0.2em] text-gold/60 uppercase">
              Contacto
            </p>
            <div className="space-y-2 text-sm text-white/40">
              <p>{SITE.location}</p>
              <a href={`tel:${SITE.phone}`} className="block hover:text-gold">
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="block hover:text-gold">
                {SITE.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-[11px] text-white/25">
            © {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6 opacity-20">
            <Image src={ASSETS.window} alt="" width={20} height={20} className="invert" />
            <Image src={ASSETS.globe} alt="" width={20} height={20} className="invert" />
            <Image src={ASSETS.file} alt="" width={20} height={20} className="invert" />
          </div>
        </div>
      </div>
    </footer>
  );
}
