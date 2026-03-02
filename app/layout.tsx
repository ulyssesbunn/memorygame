import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Roletaum do Rataum',
  description: 'Jogo de roleta brasileira',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
