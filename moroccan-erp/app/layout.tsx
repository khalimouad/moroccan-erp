import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Moroccan ERP - إدارة المؤسسات المغربية',
  description: 'نظام إدارة المؤسسات المغربية - Moroccan ERP Management System with CGNC compliance',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" dir="ltr">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
