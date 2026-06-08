"use client"

import Link from "next/link"
import { GraduationCap, ArrowRight, Users, Globe2, Rocket } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/i18n-provider"

export function AcademyPreview() {
  const { t, locale } = useI18n()

  const highlights = [
    { icon: Users, value: "1,200+", label: { ko: "교육생", en: "Learners" } },
    { icon: Globe2, value: "18", label: { ko: "협력 국가", en: "Countries" } },
    { icon: Rocket, value: "40+", label: { ko: "런칭 프로젝트", en: "Projects Shipped" } },
  ]

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-primary">
                <GraduationCap className="size-3.5" />
                {t("section.academy.title")}
              </span>
              <h2 className="mt-4 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {t("section.academy.subtitle")}
              </h2>
              <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
                {t("academy.mission.desc")}
              </p>
              <Link
                href="/academy"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
              >
                {t("academy.join")}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map((h) => (
                <div
                  key={h.value}
                  className="rounded-2xl border border-border bg-background/60 p-5 text-center"
                >
                  <h.icon className="mx-auto size-6 text-primary" />
                  <p className="mt-3 text-2xl font-bold text-foreground">{h.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{h.label[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
