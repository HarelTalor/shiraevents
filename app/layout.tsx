import type { Metadata } from 'next'
import { Assistant, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const assistant = Assistant({ 
  subsets: ['hebrew', 'latin'],
  variable: '--font-assistant',
  weight: ['300', '400', '500', '600', '700'],
})

const dmSans = DM_Sans({ 
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'שירה בלונים | עיצוב אירועים וקירות בלונים פרימיום',
  description: 'עיצוב קירות בלונים מותאמים אישית וחבילות אירועים יוקרתיות. שירה בלונים (SHIRA BALLOONS) - הופכים כל חגיגה לאומנות בלתי נשכחת.',
  icons: {
    icon: '/images/shira_logo_white.png',
    apple: '/images/shira_logo_white.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${assistant.variable} ${dmSans.variable} font-sans antialiased overflow-x-hidden selection:bg-primary selection:text-white`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
