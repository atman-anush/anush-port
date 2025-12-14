import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { LoadingCube } from "@/components/loading-cube"
import { StarsRocket } from "@/components/stars-rocket"
import { BackgroundClock } from "@/components/background-clock"
import "./globals.css"

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
})

export const metadata: Metadata = {
    title: "ANUSH KHANNAN K | Founder & Product Builder",
    description: "Building clean, scalable, and intelligent digital products. Founder of Byte Bloom Studio.",
    keywords: ["ANUSH KHANNAN K", "Byte Bloom Studio", "Product Builder", "Founder", "CSBS"],
    authors: [{ name: "ANUSH KHANNAN K" }],
    openGraph: {
        title: "ANUSH KHANNAN K | Founder & Product Builder",
        description: "Building clean, scalable, and intelligent digital products.",
        type: "website",
    },
    generator: 'v0.app'
}

export const viewport: Viewport = {
    themeColor: "#050608",
    width: "device-width",
    initialScale: 1,
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" className={inter.variable}>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
                <link href="https://api.fontshare.com/v2/css?f[]=clash-display@400,600,700&display=swap" rel="stylesheet" />
            </head>
            <body className="font-sans antialiased bg-[#050608] text-[#E6EAF2] overflow-x-hidden">
                <LoadingCube />
                <StarsRocket />
                {children}
            </body>
        </html>
    )
}
