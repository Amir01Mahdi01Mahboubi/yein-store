"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { ProductCard } from "@/components/product-card"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/i18n-provider"
import { products } from "@/lib/data/products"

export function ProductShowcase() {
  const { t } = useI18n()

  return (
    <section id="products" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading
          title={t("section.featured.title")}
          subtitle={t("section.featured.subtitle")}
        />
        <Link
          href="#"
          className="hidden shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline sm:inline-flex"
        >
          {t("common.viewall")}
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, 4).map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>

      <div className="mt-16 flex items-end justify-between gap-4">
        <SectionHeading
          title={t("section.trending.title")}
          subtitle={t("section.trending.subtitle")}
        />
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(2, 6).map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
