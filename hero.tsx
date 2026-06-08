"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"
import { useI18n } from "@/lib/i18n/i18n-provider"
import { Counter } from "@/components/counter"

export function Hero() {
  const { t } = useI18n()
  const title = t("hero.title").split("\n")

  const stats = [
    { value: 2400, suffix: "+", labelKey: "hero.stat.products" as const },
    { value: 180, suffix: "K", labelKey: "hero.stat.customers" as const },
    { value: 92, suffix: "", labelKey: "hero.stat.countries" as const },
    { value: 4.9, suffix: "", labelKey: "hero.stat.rating" as const, decimals: 1 },
  ]

  return (
    <section className="relative overflow-hidden">
      {/* background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--border)_60%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--border)_60%,transparent)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <Sparkles className="size-3.5 text-primary" />
            {t("hero.badge")}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            {title.map((line, i) => (
              <span key={i} className={i === 1 ? "text-gradient block" : "block text-foreground"}>
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
            >
              {t("hero.cta.primary")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              {t("hero.cta.secondary")}
            </Link>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.labelKey}>
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  <Counter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{t(s.labelKey)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-border glass p-2">
            <div className="grid h-full grid-cols-2 grid-rows-2 gap-2">
              {[
                "/products/earbuds.png",
                "/products/watch.png",
                "/products/keyboard.png",
                "/products/speaker.png",
              ].map((src, i) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="overflow-hidden rounded-2xl bg-muted"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src || "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card p-4 shadow-lg">
            <p className="font-mono text-xs text-muted-foreground">{"<YEIN/>"}</p>
            <p className="mt-1 text-sm font-semibold text-foreground">99.9% Uptime</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
