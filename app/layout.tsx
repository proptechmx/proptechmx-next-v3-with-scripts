import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PROPTECHMX – Inversión inmobiliaria en México',
  description: 'Invierte en inmuebles en México desde $100 MXN con rendimientos auditados y transparencia.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
