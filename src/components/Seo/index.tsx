import { useEffect } from "react";
import type { Language } from "../../i18n/LanguageContext";

const seoCopy = {
  es: {
    title: "Bernal Baltodano | Systems Engineer y Desarrollador Full Stack",
    description: "Bernal Baltodano, Systems Engineer y desarrollador Full Stack en Costa Rica. Fundador de Possible Studio y creador de Possible Voice, la app de voz gratis para gamers.",
    imageAlt: "Portada del portafolio de Bernal Baltodano: Ingeniero en Sistemas, Desarrollador Full Stack y Freelancer",
    locale: "es_CR",
  },
  en: {
    title: "Bernal Baltodano | Systems Engineer & Full Stack Developer",
    description: "Bernal Baltodano is a Systems Engineer and Full Stack Developer in Costa Rica, founder of Possible Studio and creator of Possible Voice, the free voice chat app for gamers.",
    imageAlt: "Home page of Bernal Baltodano's portfolio: Systems Engineer, Full Stack Developer & Freelancer",
    locale: "en_US",
  },
} as const;

function updateMeta(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) element.content = content;
}

export default function Seo({ language }: { language: Language }) {
  useEffect(() => {
    const copy = seoCopy[language];
    document.title = copy.title;
    updateMeta('meta[name="description"]', copy.description);
    updateMeta('meta[property="og:title"]', copy.title);
    updateMeta('meta[property="og:description"]', copy.description);
    updateMeta('meta[property="og:locale"]', copy.locale);
    updateMeta('meta[property="og:image:alt"]', copy.imageAlt);
    updateMeta('meta[name="twitter:title"]', copy.title);
    updateMeta('meta[name="twitter:description"]', copy.description);
    updateMeta('meta[name="twitter:image:alt"]', copy.imageAlt);

    // El JSON-LD queda fijo en index.html (su hash está en la CSP): no se reescribe aquí.
  }, [language]);

  return null;
}
