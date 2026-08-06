import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Jost } from "next/font/google"
import { CartProvider } from "@/lib/cart-context"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
})

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
})

export const metadata: Metadata = {
  title: "NK Jewels | Handcrafted Jadau Jewelry from Hyderabad",
  description:
    "NK Jewels brings you authentic, handcrafted Jadau jewelry sourced directly from the artisans of Hyderabad, India — royal necklace sets and chandbali earrings in ruby, emerald, pearl and turquoise.",
  generator: "v0.app",
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#5a1f1a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${cormorant.variable} ${jost.variable}`}>
      <body className="antialiased bg-background font-sans">
        <CartProvider>{children}</CartProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
