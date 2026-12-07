import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "SEFIROTS · Casa de cosmética artesanal | Ciclo 2027",
  description: "Cuidado facial y corporal de inspiración ancestral. Conoce la colección, consulta sus ingredientes y haz tu pedido por WhatsApp.",
}

export const viewport: Viewport = { themeColor: "#fffefa" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  )
}
