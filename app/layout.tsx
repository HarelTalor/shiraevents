import type { Metadata } from 'next'
import { Assistant, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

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
  title: 'שירה אירועים | SHIRA BALLOONS - עיצוב בלונים לאירועים',
  description: 'שירה אירועים (SHIRA BALLOONS) - עיצוב קירות ובלונים מותאמים אישית לכל אירוע. יוצרים אווירה של שמחה וקסם עם עיצובים יוקרתיים.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${assistant.variable} ${dmSans.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
