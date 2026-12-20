import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";

import { fr, type Dictionary } from "./fr";
import { en } from "./en";
import { ln } from "./ln";

export type Language = {
  code: string;
  label: string;
  dictionary: Dictionary;
};

// Pour ajouter une langue : créer son fichier de traduction
// (par exemple sw.ts) puis ajouter une ligne ici.
export const languages: Language[] = [
  { code: "en", label: "English", dictionary: en },
  { code: "fr", label: "Français", dictionary: fr },
  { code: "ln", label: "Lingála", dictionary: ln }
];

const STORAGE_KEY = "marstudio-language";
const DEFAULT_CODE = "fr";

function findLanguage(code: string | null | undefined): Language {
  return (
    languages.find(item => item.code === code) ??
    languages.find(item => item.code === DEFAULT_CODE) ??
    languages[0]
  );
}

function readStoredCode(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

type I18nValue = {
  t: Dictionary;
  language: Language;
  languages: Language[];
  setLanguage: (code: string) => void;
};

const I18nContext = createContext<I18nValue | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() =>
    findLanguage(readStoredCode())
  );

  useEffect(() => {
    document.documentElement.lang = language.code;
  }, [language]);

  const value = useMemo<I18nValue>(
    () => ({
      t: language.dictionary,
      language,
      languages,
      setLanguage: (code: string) => {
        const next = findLanguage(code);
        setLanguageState(next);
        try {
          window.localStorage.setItem(STORAGE_KEY, next.code);
        } catch {
          // Le stockage peut être indisponible : on ignore.
        }
      }
    }),
    [language]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18n doit être utilisé dans I18nProvider");
  }

  return context;
}
