"use client"

import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/i18n-provider"
import { Mail, ArrowRight } from "lucide-react"

const EMAIL = "amir.mahdi.mahboubi2005@gmail.com"

export function ContactCta() {
  const { t } = useI18n()
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 md:p-16">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t("about.contact")}
            </h2>
            <p className="mt-3 max-w-xl text-pretty text-muted-foreground">{t("about.mission.desc")}</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Mail className="size-4" />
              {EMAIL}
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
