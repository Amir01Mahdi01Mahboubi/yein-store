"use client"

import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  className,
  icon: Icon,
}: {
  title: string
  subtitle?: string
  align?: "left" | "center"
  className?: string
  icon?: LucideIcon
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-2",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <h2 className="flex items-center gap-2.5 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
        {Icon && (
          <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon className="size-5" />
          </span>
        )}
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
