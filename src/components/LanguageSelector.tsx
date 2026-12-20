import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";

import { useI18n } from "@/i18n";

export default function LanguageSelector({
  className = ""
}: {
  className?: string;
}) {
  const { t, language, languages, setLanguage } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointer(event: MouseEvent | TouchEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={`lang-select ${open ? "lang-open" : ""} ${className}`}
    >
      <button
        type="button"
        className="lang-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(value => !value)}
      >
        <Globe size={16} className="lang-globe" />
        <span className="lang-trigger-text">
          <strong>{t.languageLabel}</strong>
          <small>{language.label}</small>
        </span>
        <ChevronDown size={14} className="lang-chevron" />
      </button>

      {open && (
        <ul className="lang-menu" role="listbox">
          {languages.map(item => (
            <li key={item.code} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={item.code === language.code}
                className={`lang-option ${
                  item.code === language.code ? "lang-option-active" : ""
                }`}
                onClick={() => {
                  setLanguage(item.code);
                  setOpen(false);
                }}
              >
                <span>{item.label}</span>
                {item.code === language.code && <Check size={15} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
