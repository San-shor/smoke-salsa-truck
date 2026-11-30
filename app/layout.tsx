import type { Metadata } from 'next'
import { Anton, Inter } from 'next/font/google'
import './globals.css'

const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--f-display' })
const inter = Inter({ subsets: ['latin'], variable: '--f-sans' })

export const metadata: Metadata = {
  title: 'Smoke & Salsa · Food Truck',
  description: 'Smoked tacos and smash burgers. Find the truck today. A WebNest Studio demo: Next.js website with content managed in Sanity.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
