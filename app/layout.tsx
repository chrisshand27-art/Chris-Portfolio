import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Chris Shan D' Rozario - UX Designer & Data Specialist",
  description:
    "I bridge the gap between business needs and technology solutions, delivering exceptional insights through analytics and user-centered design. HFI-CUA Certified Senior User Experience Designer.",
  keywords: [
    "UX Designer",
    "Data Specialist",
    "User Experience",
    "Business Analytics",
    "HFI CUA Certified",
    "Portfolio",
    "Chris Shan D' Rozario",
  ],
  authors: [{ name: "Chris Shan D' Rozario" }],
  creator: "Chris Shan D' Rozario",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://v0-chris-ux-portfolio.vercel.app/",
    title: "Chris Shan D' Rozario - UX Designer & Data Specialist",
    description:
      "I bridge the gap between business needs and technology solutions, delivering exceptional insights through analytics and user-centered design.",
    siteName: "Chris Shan D' Rozario Portfolio",
    images: [
      {
        url: "/images/hero-portrait.png",
        width: 1200,
        height: 630,
        alt: "Chris Shan D' Rozario - UX Designer & Data Specialist Portfolio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chris Shan D' Rozario - UX Designer & Data Specialist",
    description:
      "I bridge the gap between business needs and technology solutions, delivering exceptional insights through analytics and user-centered design.",
    images: ["/images/hero-portrait.png"],
    creator: "@chrisshand27",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Add your Google Search Console verification code
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://v0-chris-ux-portfolio.vercel.app/" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
