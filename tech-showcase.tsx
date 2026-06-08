"use client"

import { Boxes, Languages, MoonStar, Bot, Smartphone, Accessibility } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/i18n-provider"
import type { Dict } from "@/lib/i18n/dictionary"

const features: {
  icon: typeof Boxes
  titleKey: keyof Dict
  descKey: keyof Dict
}[] = [
  { icon: Boxes, titleKey: "tech.f1.title", descKey: "tech.f1.desc" },
  { icon: Languages, titleKey: "tech.f2.title", descKey: "tech.f2.desc" },
  { icon: MoonStar, titleKey: "tech.f3.title", descKey: "tech.f3.desc" },
  { icon: Bot, titleKey: "tech.f4.title", descKey: "tech.f4.desc" },
  { icon: Smartphone, titleKey: "tech.f5.title", descKey: "tech.f5.desc" },
  { icon: Accessibility, titleKey: "tech.f6.title", descKey: "tech.f6.desc" },
]

export function TechShowcase() {
  const { t } = useI18n()

  return (
    <section className="relative overflow-hidden border-y border-border bg-card/30 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          title={t("section.tech.title")}
          subtitle={t("section.tech.subtitle")}
          align="center"
          className="mx-auto"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.titleKey} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <span className="inline-grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <f.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">{t(f.titleKey)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {t(f.descKey)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
