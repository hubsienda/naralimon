import type { Locale } from "./types";

export const publicCopy = {
  es: {
    hero: {
      kicker: "UNA NUEVA ETAPA DE NARALIMON",
      title: "Algo extraordinario está tomando forma.",
      lead: "Estamos dando vida a nuevas ideas, creaciones originales y proyectos que merecen ser descubiertos. No vamos a desvelarlo todo todavía, pero lo que viene promete sorprender.",
      soon: "MUY PRONTO",
    },
    // The following two pages remain disabled while their future content is redesigned.
    about: {
      kicker: "NOSOTROS", title: "Página en preparación",
      intro: "Estamos preparando una nueva etapa para Naralimon.",
      sections: [] as { title: string; body: string }[],
      cta: "INICIO",
    },
    contact: {
      kicker: "CONTACTO", title: "Página en preparación",
      intro: "Esta sección volverá a estar disponible próximamente.",
      fallback: "Email:",
    },
    footer: {
      privacy: "PRIVACIDAD", cookies: "COOKIES", legal: "AVISO LEGAL",
      manageCookies: "GESTIONAR COOKIES",
    },
  },
  en: {
    hero: {
      kicker: "A NEW CHAPTER FOR NARALIMON",
      title: "Something extraordinary is taking shape.",
      lead: "We're bringing fresh ideas, original creations and exciting new projects to life. We're keeping the details under wraps for now, but there's plenty to look forward to.",
      soon: "COMING SOON",
    },
    about: {
      kicker: "ABOUT", title: "Page in preparation",
      intro: "We're preparing a new chapter for Naralimon.",
      sections: [] as { title: string; body: string }[],
      cta: "HOME",
    },
    contact: {
      kicker: "CONTACT", title: "Page in preparation",
      intro: "This section will return soon.",
      fallback: "Email:",
    },
    footer: {
      privacy: "PRIVACY", cookies: "COOKIES", legal: "LEGAL NOTICE",
      manageCookies: "MANAGE COOKIES",
    },
  },
} as const;

export function getPublicCopy(locale: Locale) {
  return publicCopy[locale];
}
