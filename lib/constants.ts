export const SITE = {
  name: "A TÉCNICO",
  tagline: "Arquitectura de cristal & aluminio",
  location: "Costa Blanca, España",
  phone: "+34 600 000 000",
  email: "info@atecnico.es",
  whatsapp: "34600000000",
  whatsappMessage:
    "Hola, me gustaría solicitar una consulta para un proyecto en Costa Blanca.",
} as const;

export const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#filosofia", label: "Filosofía" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const SERVICES = [
  {
    id: "aluminio",
    title: "Sistemas de Aluminio Minimalista",
    subtitle: "Perfiles Schüco · Precisión suiza",
    description:
      "Ventanas de alto rendimiento con perfiles ultra-delgados. Máxima luz, mínima interrupción visual.",
    icon: "window" as const,
  },
  {
    id: "cristales",
    title: "Cortinas de Cristal",
    subtitle: "Espacios sin límites",
    description:
      "Sistemas plegables que transforman terrazas en salones. Protección total sin perder la vista al mar.",
    icon: "window" as const,
  },
  {
    id: "pergolas",
    title: "Pérgolas Bioclimáticas",
    subtitle: "Control climático inteligente",
    description:
      "Lamas orientables que regulan luz y temperatura. Arquitectura exterior de lujo mediterráneo.",
    icon: "window" as const,
  },
  {
    id: "mosquiteras",
    title: "Mosquiteras de Diseño",
    subtitle: "Invisible · Funcional",
    description:
      "Protección discreta integrada en el sistema. Sin comprometer la estética minimalista.",
    icon: "window" as const,
  },
  {
    id: "cerramientos",
    title: "Cerramientos",
    subtitle: "Ampliación de espacios",
    description:
      "Cristal templado y aluminio para crear nuevos ambientes. De la terraza al living permanente.",
    icon: "window" as const,
  },
  {
    id: "automatizacion",
    title: "Automatización",
    subtitle: "Smart home premium",
    description:
      "Control domótico de persianas, pérgolas y cortinas de cristal desde cualquier dispositivo.",
    icon: "globe" as const,
  },
  {
    id: "acristalamiento",
    title: "Acristalamiento",
    subtitle: "Clase A+ energética",
    description:
      "Doble y triple acristalamiento de última generación. Aislamiento acústico y térmico superior.",
    icon: "window" as const,
  },
  {
    id: "reformas",
    title: "Reformas de Lujo",
    subtitle: "Proyectos llave en mano",
    description:
      "Renovación integral de villas y chalets. Coordinación con arquitectos y estudios de diseño.",
    icon: "file" as const,
  },
] as const;

export const CLIENTS = [
  {
    title: "Villas de Lujo",
    description: "Propiedades exclusivas en Jávea, Moraira, Altea y Denia.",
  },
  {
    title: "Arquitectos",
    description: "Partners técnicos para estudios que exigen precisión milimétrica.",
  },
  {
    title: "Promotores",
    description: "Ejecución a escala en desarrollos residenciales premium.",
  },
  {
    title: "Propietarios Internacionales",
    description: "Servicio bilingüe para clientes en toda Europa y más allá.",
  },
] as const;

export const PROJECTS = [
  {
    id: "villa-moraira",
    title: "Villa Moraira",
    location: "Costa Blanca Norte",
    beforeLabel: "Terraza abierta",
    afterLabel: "Cortina de cristal integrada",
    accent: "from-amber-900/40 to-stone-900/60",
    accentAfter: "from-sky-900/30 to-slate-800/50",
  },
  {
    id: "chalet-javea",
    title: "Chalet Jávea",
    location: "Vistas al Montgó",
    beforeLabel: "Ventanas convencionales",
    afterLabel: "Sistema minimal Schüco",
    accent: "from-zinc-800/60 to-neutral-900/70",
    accentAfter: "from-yellow-900/20 to-zinc-900/60",
  },
  {
    id: "penthouse-altea",
    title: "Penthouse Altea",
    location: "Frente al mar",
    beforeLabel: "Pérgola estática",
    afterLabel: "Bioclimática automatizada",
    accent: "from-slate-800/50 to-gray-900/70",
    accentAfter: "from-amber-800/25 to-stone-900/60",
  },
] as const;
