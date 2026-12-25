import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "./LanguageContext";

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Sin botón: el idioma sale de la dirección. /es es la versión que Google enseña a quien busca en español.
  const [language, setLanguage] = useState<Language>(() => (/^\/es(\/|$)/.test(window.location.pathname) ? "es" : "en"));

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
