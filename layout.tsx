import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Providers } from "@/components/providers"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "YEIN STORE — Korean Innovation, Global Shopping",
    template: "%s | YEIN STORE",
  },
  description:
    "A flagship Korean technology platform combining premium e-commerce with the portfolio of software engineer Amir Mahdi Mahboubi, founder of Yein Academy.",
  keywords: [
    "YEIN STORE",
    "Korean e-commerce",
    "Amir Mahdi Mahboubi",
    "Yein Academy",
    "software engineer portfolio",
    "Next.js",
  ],
  authors: [{ name: "Amir Mahdi Mahboubi", url: "mailto:amir.mahdi.mahboubi2005@gmail.com" }],
  creator: "Amir Mahdi Mahboubi",
  openGraph: {
    title: "YEIN STORE — Korean Innovation, Global Shopping",
    description:
      "Premium Korean commerce platform & developer portfolio by Amir Mahdi Mahboubi.",
    type: "website",
    locale: "ko_KR",
    siteName: "YEIN STORE",
  },
  twitter: {
    card: "summary_large_image",
    title: "YEIN STORE — Korean Innovation, Global Shopping",
    description:
      "Premium Korean commerce platform & developer portfolio by Amir Mahdi Mahboubi.",
  },
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0e14" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
