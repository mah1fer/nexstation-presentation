import type { Metadata } from 'next'
import './globals.css'
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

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
    <html lang="pt-BR" className={cn("h-full dark", "font-sans", geist.variable)}>
      <body className="h-full overflow-hidden" style={{ background: '#0D0B1E' }}>
        {children}
      </body>
    </html>
  )
}
