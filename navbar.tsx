"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, Search, ShoppingBag, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useI18n } from "@/lib/i18n/i18n-provider"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", key: "nav.home" as const },
  { href: "/#products", key: "nav.products" as const },
  { href: "/projects", key: "nav.projects" as const },
  { href: "/academy", key: "nav.academy" as const },
  { href: "/about", key: "nav.about" as const },
]

export function Navbar() {
  const { t } = useI18n()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement */}
      <div className="bg-primary text-primary-foreground">
        <p className="mx-auto max-w-7xl px-4 py-1.5 text-center text-xs font-medium">
          {t("announcement.text")}
        </p>
      </div>

      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled ? "glass border-border shadow-sm" : "border-transparent bg-background",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link href="/" aria-label="YEIN STORE home">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    pathname === l.href
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Search"
              className="hidden size-9 items-center justify-center rounded-full border border-border bg-card/60 text-foreground/80 transition-colors hover:bg-accent sm:inline-flex"
            >
              <Search className="size-[18px]" />
            </button>
            <div className="hidden sm:block">
              <LanguageToggle />
            </div>
            <ThemeToggle />
            <button
              type="button"
              aria-label={t("nav.cart")}
              className="relative inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/60 text-foreground/80 transition-colors hover:bg-accent"
            >
              <ShoppingBag className="size-[18px]" />
              <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                3
              </span>
            </button>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/60 text-foreground/80 lg:hidden"
            >
              {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="border-t border-border lg:hidden">
            <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
                  >
                    {t(l.key)}
                  </Link>
                </li>
              ))}
              <li className="mt-2 flex items-center gap-3 px-3">
                <LanguageToggle />
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
