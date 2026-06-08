"use client"

import Link from "next/link"
import { Mail, Globe } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import { Logo } from "@/components/logo"
import { useI18n } from "@/lib/i18n/i18n-provider"

const EMAIL = "amir.mahdi.mahboubi2005@gmail.com"

const columns = [
  {
    titleKey: "footer.shop" as const,
    links: ["nav.products", "section.featured.title", "section.trending.title", "cat.electronics"] as const,
  },
  {
    titleKey: "footer.company" as const,
    links: ["nav.about", "nav.academy", "nav.projects", "nav.contact"] as const,
  },
  {
    titleKey: "footer.support" as const,
    links: ["section.faq.title", "nav.contact", "footer.privacy", "footer.terms"] as const,
  },
]

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="relative mt-24 border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + developer */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("brand.tagline")}
            </p>

            <div className="mt-6 rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {t("footer.designed")}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                Amir Mahdi Mahboubi
              </p>
              <p className="text-sm text-muted-foreground">아미르 마흐디 마흐부비</p>
              <p className="mt-1 text-xs text-primary">
                {t("about.role")} · {t("about.founder")}
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {EMAIL}
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2">
              {[
                { icon: GithubIcon, label: "GitHub", href: "https://github.com" },
                { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com" },
                { icon: Mail, label: "Email", href: `mailto:${EMAIL}` },
                { icon: Globe, label: "Portfolio", href: "/about" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.titleKey}>
              <h3 className="text-sm font-semibold text-foreground">{t(col.titleKey)}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((linkKey) => (
                  <li key={linkKey}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {t(linkKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">{t("footer.rights")}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-foreground">{t("footer.privacy")}</Link>
            <Link href="#" className="hover:text-foreground">{t("footer.terms")}</Link>
            <Link href="#" className="hover:text-foreground">{t("footer.cookies")}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
