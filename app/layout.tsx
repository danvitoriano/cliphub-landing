import './globals.css'
import { Inter } from 'next/font/google'
import { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://cliphub.vercel.app'),
  title: 'ClipHub - Hub de Creators para Cortes de Lives',
  description: 'A primeira plataforma do Brasil que conecta streamers com editores profissionais para criar cortes incríveis das suas lives',
  keywords: ['streamers', 'editores', 'cortes', 'lives', 'twitch', 'youtube', 'creators'],
  authors: [{ name: 'ClipHub Team' }],
  openGraph: {
    title: 'ClipHub - Hub de Creators para Cortes de Lives',
    description: 'Conectamos streamers com editores profissionais',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'ClipHub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClipHub - Hub de Creators para Cortes de Lives',
    description: 'Conectamos streamers com editores profissionais',
  },
  robots: 'index, follow',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-white">
          {children}
        </div>
      </body>
    </html>
  )
}
