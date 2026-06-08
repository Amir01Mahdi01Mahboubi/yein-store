"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ReactNode } from "react"
import { I18nProvider } from "@/lib/i18n/i18n-provider"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
    >
      <I18nProvider>{children}</I18nProvider>
    </NextThemesProvider>
  )
}
