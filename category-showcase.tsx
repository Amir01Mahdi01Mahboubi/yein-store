"use client"

import { Laptop, Shirt, Sparkles, Home, Coffee, Gamepad2 } from "lucide-react"
import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/i18n-provider"
import type { Dict } from "@/lib/i18n/dictionary"

const categories: { key: keyof Dict; icon: typeof Laptop; count: number }[] = [
  { key: "cat.electronics", icon: Laptop, count: 642 },
  { key: "cat.fashion", icon: Shirt, count: 418 },
  { key: "cat.beauty", icon: Sparkles, count: 295 },
  { key: "cat.home", icon: Home, count: 376 },
  { key: "cat.lifestyle", icon: Coffee, count: 233 },
  { key: "cat.gaming", icon: Gamepad2, count: 187 },
]

export function CategoryShowcase() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading
        title={t("section.categories.title")}
        subtitle={t("section.categories.subtitle")}
        align="center"
        className="mx-auto"
      />
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((c, i) => (
          <Reveal key={c.key} delay={i * 0.05}>
            <motion.button
              whileHover={{ y: -4 }}
              className="flex w-full flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center transition-colors hover:border-primary/40"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-accent text-primary">
                <c.icon className="size-6" />
              </span>
              <span className="text-sm font-semibold text-foreground">{t(c.key)}</span>
              <span className="text-xs text-muted-foreground">{c.count} items</span>
            </motion.button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
