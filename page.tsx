import type { Metadata } from "next"
import { AboutHero } from "@/components/about/about-hero"
import { AboutDetails } from "@/components/about/about-details"
import { ContactCta } from "@/components/about/contact-cta"

export const metadata: Metadata = {
  title: "About the Developer",
  description:
    "Amir Mahdi Mahboubi — Software Engineer and founder of Yein Academy. Portfolio, resume, skills, education, and achievements.",
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutDetails />
      <ContactCta />
    </>
  )
}
