import type { Metadata } from 'next'
import { Barlow } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/context/cart-context'
import { AuthProvider } from '@/context/auth-context'
import './globals.css'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-barlow',
})

export const metadata: Metadata = {
  title: 'GRVITY — Defy The Fall',
  description: 'Premium skate-inspired streetwear. Built for impact. Designed for movement.',
  keywords: 'skate, streetwear, urban, premium, clothing, GRVITY',
  openGraph: {
    title: 'GRVITY — Defy The Fall',
    description: 'Premium skate-inspired streetwear. Built for impact. Designed for movement.',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#0f0f0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${barlow.variable} font-sans antialiased`}>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
