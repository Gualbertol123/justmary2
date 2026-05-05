import { useState, useCallback } from "react";
import { translations, supported } from "../data/translations";

function getInitialLang() {
  const stored = localStorage.getItem("jm.lang");
  if (stored && supported.includes(stored)) return stored;
  const nav = (navigator.language || "it").slice(0, 2);
  return supported.includes(nav) ? nav : "it";
}

export function useI18n() {
  const [lang, setLangState] = useState(getInitialLang);

  const setLang = useCallback((l) => {
    if (!supported.includes(l)) return;
    localStorage.setItem("jm.lang", l);
    document.documentElement.lang = l;
    setLangState(l);
  }, []);

  const t = useCallback(
    (key) => translations[lang]?.[key] ?? translations.it[key] ?? key,
    [lang]
  );

  return { lang, setLang, t };
}
