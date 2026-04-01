import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NexStation — Apresentação de Vendas',
  description: 'Apresentação interativa de vendas — NexStation, agência de tráfego pago para imobiliárias.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="h-full overflow-hidden" style={{ background: '#0D0B1E' }}>
        {children}
      </body>
    </html>
  )
}
