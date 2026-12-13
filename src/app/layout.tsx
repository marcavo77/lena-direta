import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import Script from "next/script"
import NextTopLoader from "nextjs-toploader"
import { RealtimeProductsSync } from "@/components/realtime/RealtimeProductsSync"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const viewport: Viewport = {
  themeColor: "#0c0a09",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: "LeñaDirecta | Leña Seca y Pellets Premium con Entrega Directa",
  description:
    "Compre leña dura de calidad (Encina, Roble, Haya) secada bajo cubierto (< 20% humedad) y pellets Din+. Entrega en camión con carretilla todoterreno directamente en su domicilio.",
  keywords: [
    "leña",
    "leña seca",
    "pellets de madera",
    "pellets Din+",
    "leña de encina",
    "entrega de leña a domicilio",
    "leña cortada 33 cm",
    "leña cortada 50 cm",
  ],
  authors: [{ name: "LeñaDirecta" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "LeñaDirecta | Leña Seca y Pellets Premium",
    description:
      "Venta online y entrega a domicilio de leña dura y pellets certificados de alto rendimiento.",
    url: "https://lena-directa.company",
    siteName: "LeñaDirecta",
    locale: "es_ES",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.add('light');document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark');document.documentElement.classList.remove('light')}}catch(e){}})();`,
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-11092720445"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-11092720445');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-stone-950 text-stone-100 transition-colors duration-150">
        <NextTopLoader
          color="#f59e0b"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #f59e0b,0 0 5px #f59e0b"
        />
        <RealtimeProductsSync />
        {children}
      </body>
    </html>
  )
}
