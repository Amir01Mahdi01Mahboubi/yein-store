"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import { dictionary, type Locale, type Dict } from "./dictionary"

type I18nContextType = {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: keyof Dict) => string
}

const I18nContext = createContext<I18nContextType | null>(null)

const STORAGE_KEY = "yein-locale"

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ko")

  useEffect(() => {
    const saved = (typeof window !== "undefined" &&
      window.localStorage.getItem(STORAGE_KEY)) as Locale | null
    if (saved === "ko" || saved === "en") {
      setLocaleState(saved)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    window.localStorage.setItem(STORAGE_KEY, l)
  }, [])

  const t = useCallback(
    (key: keyof Dict) => dictionary[locale][key] ?? dictionary.en[key] ?? String(key),
    [locale],
  )

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}
