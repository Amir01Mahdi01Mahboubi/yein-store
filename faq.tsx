"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { useI18n } from "@/lib/i18n/i18n-provider"

const faqs = [
  {
    q: { ko: "전 세계로 배송되나요?", en: "Do you ship worldwide?" },
    a: {
      ko: "네, 92개국 이상으로 무료 배송을 제공합니다. 지역에 따라 3~10일이 소요됩니다.",
      en: "Yes, we offer free shipping to over 92 countries. Delivery takes 3–10 days depending on your region.",
    },
  },
  {
    q: { ko: "반품 정책은 어떻게 되나요?", en: "What is your return policy?" },
    a: {
      ko: "모든 제품은 구매 후 30일 이내 무료 반품이 가능합니다.",
      en: "All products can be returned free of charge within 30 days of purchase.",
    },
  },
  {
    q: { ko: "결제는 어떤 방법을 지원하나요?", en: "What payment methods are supported?" },
    a: {
      ko: "주요 신용카드, 페이팔, 카카오페이, 네이버페이를 지원합니다.",
      en: "We support major credit cards, PayPal, KakaoPay, and Naver Pay.",
    },
  },
  {
    q: { ko: "정품 인증은 어떻게 하나요?", en: "How can I verify authenticity?" },
    a: {
      ko: "모든 제품에는 고유 인증 코드가 부여되며 웹사이트에서 확인할 수 있습니다.",
      en: "Every product comes with a unique authentication code verifiable on our website.",
    },
  },
]

export function Faq() {
  const { t, locale } = useI18n()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <SectionHeading
        title={t("section.faq.title")}
        subtitle={t("section.faq.subtitle")}
        align="center"
        className="mx-auto"
      />
      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div key={i} className="overflow-hidden rounded-2xl border border-border bg-card">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-foreground">{f.q[locale]}</span>
                <Plus
                  className={`size-5 shrink-0 text-primary transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                      {f.a[locale]}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
