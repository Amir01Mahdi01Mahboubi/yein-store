"use client"

import { Star, Quote } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/i18n-provider"

const reviews = [
  {
    name: "Ji-woo Kim",
    role: { ko: "서울, 대한민국", en: "Seoul, South Korea" },
    text: {
      ko: "디자인과 품질 모두 최고입니다. 배송도 빠르고 앱 경험이 정말 매끄러워요.",
      en: "Top-tier in both design and quality. Fast shipping and an incredibly smooth app experience.",
    },
    initial: "J",
  },
  {
    name: "Emma Wilson",
    role: { ko: "런던, 영국", en: "London, UK" },
    text: {
      ko: "한국 디자인 감성이 그대로 느껴져요. 다국어 지원이 완벽해서 쇼핑이 편했습니다.",
      en: "You can feel the Korean design sensibility. The flawless multi-language support made shopping easy.",
    },
    initial: "E",
  },
  {
    name: "Hiroshi Tanaka",
    role: { ko: "도쿄, 일본", en: "Tokyo, Japan" },
    text: {
      ko: "AI 추천이 정말 정확합니다. 제가 원하는 제품을 정확히 찾아줬어요.",
      en: "The AI recommendations are remarkably accurate. It found exactly the products I wanted.",
    },
    initial: "H",
  },
]

export function Reviews() {
  const { t, locale } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading
        title={t("section.reviews.title")}
        subtitle={t("section.reviews.subtitle")}
        align="center"
        className="mx-auto"
      />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
              <Quote className="size-7 text-primary/30" />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-current text-amber-500" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
                {r.text[locale]}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {r.initial}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">{r.name}</span>
                  <span className="block text-xs text-muted-foreground">{r.role[locale]}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
