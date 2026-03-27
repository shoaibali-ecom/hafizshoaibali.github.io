import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const syne = Syne({ 
  subsets: ["latin"],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Hafiz Shoaib Ali | Senior Amazon Brand Manager',
  description: 'Senior Amazon Brand Manager with 7 years of agency experience scaling 7-figure brands across Amazon US, UK and EU marketplaces. Expert in PPC, organic ranking, listing optimization, and P&L management.',
  keywords: ['Amazon Brand Manager', 'Amazon PPC Expert', 'e-Commerce Manager', 'Amazon Advertising', 'Hafiz Shoaib Ali'],
  authors: [{ name: 'Hafiz Shoaib Ali' }],
  openGraph: {
    title: 'Hafiz Shoaib Ali | Senior Amazon Brand Manager',
    description: 'Senior Amazon Brand Manager with 7 years of agency experience scaling 7-figure brands.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
