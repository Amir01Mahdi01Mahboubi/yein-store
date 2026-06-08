"use client"

import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { useI18n } from "@/lib/i18n/i18n-provider"
import type { Locale } from "@/lib/i18n/dictionary"
import { Target, Compass, Rocket, GraduationCap, Award } from "lucide-react"

type Bilingual = { ko: string; en: string }

const skills: { titleKey: "about.skills.frontend" | "about.skills.backend" | "about.skills.cloud" | "about.skills.languages"; items: string[] }[] = [
  { titleKey: "about.skills.frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vue"] },
  { titleKey: "about.skills.backend", items: ["Node.js", "PostgreSQL", "Prisma", "GraphQL", "REST APIs", "Redis"] },
  { titleKey: "about.skills.cloud", items: ["Vercel", "AWS", "Docker", "Git", "CI/CD", "Figma"] },
  { titleKey: "about.skills.languages", items: ["TypeScript", "JavaScript", "Python", "Go", "SQL", "Korean / English"] },
]

const education: { school: Bilingual; degree: Bilingual; period: string }[] = [
  {
    school: { ko: "서울대학교", en: "Seoul National University" },
    degree: { ko: "컴퓨터공학 학사", en: "B.S. in Computer Science" },
    period: "2021 — 2025",
  },
  {
    school: { ko: "예인 아카데미", en: "Yein Academy" },
    degree: { ko: "창립자 · 수석 강사", en: "Founder · Lead Instructor" },
    period: "2023 — Present",
  },
]

const achievements: Bilingual[] = [
  { ko: "전국 대학생 해커톤 대상 수상", en: "Grand Prize, National Collegiate Hackathon" },
  { ko: "오픈소스 기여자 — 10K+ GitHub 스타 프로젝트", en: "Open-source contributor — 10K+ star projects" },
  { ko: "예인 아카데미 설립 및 200명 이상 교육", en: "Founded Yein Academy, taught 200+ students" },
  { ko: "기술 컨퍼런스 연사 — 한국 프론트엔드 밋업", en: "Speaker — Korea Frontend Meetup" },
]

export function AboutDetails() {
  const { t, locale } = useI18n()

  const pillars = [
    { icon: Target, titleKey: "about.bio.title" as const, descKey: "about.bio.desc" as const },
    { icon: Compass, titleKey: "about.mission.title" as const, descKey: "about.mission.desc" as const },
    { icon: Rocket, titleKey: "about.goals.title" as const, descKey: "about.goals.desc" as const },
  ]

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      {/* Pillars */}
      <div className="grid gap-5 md:grid-cols-3">
        {pillars.map(({ icon: Icon, titleKey, descKey }, i) => (
          <Reveal key={titleKey} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
              <div className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{t(titleKey)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(descKey)}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Skills */}
      <div className="mt-20">
        <SectionHeading title={t("about.skills")} subtitle="" align="left" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.titleKey} delay={i * 0.06}>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
                  {t(group.titleKey)}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Education + Achievements */}
      <div className="mt-20 grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading title={t("about.education")} subtitle="" align="left" icon={GraduationCap} />
          <div className="mt-6 space-y-4">
            {education.map((edu, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5">
                  <div>
                    <h4 className="font-semibold text-foreground">{edu.school[locale as Locale]}</h4>
                    <p className="mt-0.5 text-sm text-muted-foreground">{edu.degree[locale as Locale]}</p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{edu.period}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading title={t("about.achievements")} subtitle="" align="left" icon={Award} />
          <div className="mt-6 space-y-3">
            {achievements.map((a, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
                  <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Award className="size-4" />
                  </div>
                  <p className="text-sm text-foreground">{a[locale as Locale]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
