import type { Metadata, Viewport } from 'next'
import { Poppins, Inter } from 'next/font/google'

import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Kopi Nusantara - Kopi Lokal Premium Indonesia',
  description: 'Kopi lokal premium dari seluruh nusantara. Kami menyediakan biji kopi, kopi bubuk, dan minuman siap saji dengan kualitas terbaik.',
  keywords: 'kopi lokal, kopi premium, kopi nusantara, kopi bubuk, biji kopi',
  authors: [{ name: 'Kopi Nusantara' }],
  openGraph: {
    title: 'Kopi Nusantara - Kopi Lokal Premium Indonesia',
    description: 'Nikmati kopi lokal premium dari berbagai daerah di Indonesia',
    type: 'website',
    locale: 'id_ID',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#6B4423',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">{children}</body>
    </html>
  )
}
