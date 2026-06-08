"use client"

import { useI18n } from "@/lib/i18n/i18n-provider"

export function LanguageToggle() {
  const { locale, setLocale } = useI18n()

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-full border border-border bg-card/60 p-0.5 text-xs font-medium"
    >
      <button
        type="button"
        aria-pressed={locale === "ko"}
        onClick={() => setLocale("ko")}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          locale === "ko"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        한국어
      </button>
      <button
        type="button"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          locale === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        EN
      </button>
    </div>
  )
}
