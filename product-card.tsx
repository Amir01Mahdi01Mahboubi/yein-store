"use client"

import Image from "next/image"
import { Star, Plus } from "lucide-react"
import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n/i18n-provider"
import type { Product } from "@/lib/data/products"

const badgeStyles: Record<string, string> = {
  new: "bg-primary text-primary-foreground",
  sale: "bg-destructive text-white",
  best: "bg-foreground text-background",
}

export function ProductCard({ product }: { product: Product }) {
  const { t, locale } = useI18n()

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        {product.badge && (
          <span
            className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[11px] font-semibold ${badgeStyles[product.badge]}`}
          >
            {t(`product.${product.badge}` as "product.new" | "product.sale" | "product.best")}
          </span>
        )}
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name[locale]}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          aria-label={t("product.add")}
          className="absolute bottom-3 right-3 grid size-10 translate-y-2 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Plus className="size-5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium text-primary">{t(product.categoryKey)}</p>
        <h3 className="line-clamp-1 text-sm font-semibold text-foreground">
          {product.name[locale]}
        </h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="size-3.5 fill-current text-amber-500" />
          <span className="font-medium text-foreground">{product.rating}</span>
          <span>({product.reviews.toLocaleString()})</span>
        </div>
        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold text-foreground">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
