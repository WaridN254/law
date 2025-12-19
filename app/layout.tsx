import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
// import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Company Website - Transform Your Business',
  description: 'Professional business consulting and digital transformation services. We help companies accelerate growth through strategic innovation and cutting-edge solutions.',
  generator: 'Next.js',
  // icons removed for v0 cleanup
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        {/* <Analytics /> removed for v0 cleanup */}
      </body>
    </html>
  )
}
