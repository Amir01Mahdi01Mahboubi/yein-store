"use client"

import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/i18n-provider"
import { Counter } from "@/components/counter"
import Image from "next/image"
import { Mail, Download, MapPin, Sparkles } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"

const EMAIL = "amir.mahdi.mahboubi2005@gmail.com"

export function AboutHero() {
  const { t } = useI18n()
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.4]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:py-28 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="size-3.5" />
              {t("about.role")} · {t("about.founder")}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl">
              Amir Mahdi Mahboubi
            </h1>
            <p className="mt-2 text-xl text-muted-foreground md:text-2xl">아미르 마흐디 마흐부비</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {t("about.intro")}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              Seoul, South Korea
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Mail className="size-4" />
                {t("about.contact")}
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary"
              >
                <Download className="size-4" />
                {t("about.resume")}
              </a>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="grid size-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <GithubIcon className="size-[18px]" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="grid size-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <LinkedinIcon className="size-[18px]" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="justify-self-center">
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-primary/20 blur-2xl" aria-hidden="true" />
            <div className="relative aspect-[4/5] w-72 overflow-hidden rounded-3xl border border-border bg-card md:w-80">
              <Image
                src="/developer.png"
                alt="Portrait of Amir Mahdi Mahboubi"
                fill
                className="object-cover"
                sizes="320px"
                priority
              />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 pb-16 md:grid-cols-4">
        {[
          { v: 5, s: "+", label: { ko: "년 경력", en: "Years Experience" } },
          { v: 40, s: "+", label: { ko: "완료 프로젝트", en: "Projects Shipped" } },
          { v: 200, s: "+", label: { ko: "교육생", en: "Students Taught" } },
          { v: 15, s: "+", label: { ko: "기술 스택", en: "Technologies" } },
        ].map((stat, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <div className="rounded-2xl border border-border bg-card/50 p-5">
              <p className="text-3xl font-bold text-foreground">
                <Counter to={stat.v} suffix={stat.s} />
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                <LocaleLabel label={stat.label} />
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function LocaleLabel({ label }: { label: { ko: string; en: string } }) {
  const { locale } = useI18n()
  return <>{label[locale]}</>
}
