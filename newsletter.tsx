"use client"

import { useState } from "react"
import { Send, CheckCircle2 } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/i18n-provider"

export function Newsletter() {
  const { t } = useI18n()
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState("")

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]"
          />
          <div className="relative mx-auto max-w-xl text-center">
            <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
              {t("section.newsletter.title")}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-pretty text-sm leading-relaxed text-primary-foreground/80">
              {t("section.newsletter.subtitle")}
            </p>

            {submitted ? (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-background/20 px-4 py-2 text-sm font-medium">
                <CheckCircle2 className="size-4" />
                {t("brand.name")}!
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (email) setSubmitted(true)
                }}
                className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("section.newsletter.placeholder")}
                  aria-label={t("section.newsletter.placeholder")}
                  className="h-11 flex-1 rounded-full border border-background/20 bg-background/10 px-5 text-sm text-primary-foreground outline-none placeholder:text-primary-foreground/60 focus:border-background/50"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-background px-6 text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
                >
                  {t("section.newsletter.button")}
                  <Send className="size-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
