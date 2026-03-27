import Link from "next/link"
import Image from "next/image"
import { Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-16 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="inline-block hover:opacity-80 transition-opacity">
              <div className="relative h-16 w-64 mix-blend-screen scale-110 origin-right">
                <Image
                  src="/images/shira_logo_white.png"
                  alt="SHIRA BALLOONS"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed text-lg font-medium max-w-sm">
              אקדמיה לעיצוב בלונים וקירות פרימיום. השירותים שלנו כוללים סדנאות מקצועיות, הכשרות לעיצוב אירועי יוקרה וליווי עסקי לאומנים בתחילת דרכם. הופכים כל חזון לאומנות מנצנצת. 🎈
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <nav className="flex flex-col gap-4">
              <Link href="#about" className="text-white/60 hover:text-white transition-all text-lg font-bold">החזון שלנו</Link>
              <Link href="#services" className="text-white/60 hover:text-white transition-all text-lg font-bold">שירותי פרימיום</Link>
              <Link href="#gallery" className="text-white/60 hover:text-white transition-all text-lg font-bold">גלריית עבודות</Link>
              <Link href="#contact" className="text-white/60 hover:text-white transition-all text-lg font-bold">יצירת קשר</Link>
            </nav>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-6">
            <div className="flex gap-4">
              <a
                href="https://instagram.com/shira_balloons"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300 group"
                aria-label="אינסטגרם"
              >
                <Instagram size={24} className="group-hover:text-white" />
              </a>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972547429766"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300 group"
                aria-label="וואטסאפ"
              >
                <MessageCircle size={24} className="group-hover:text-white" />
              </a>
            </div>
            <p className="text-white/40 text-sm italic">נתראה בשמחות ✨</p>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-[10px] font-black tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} שירה בלונים. כל הזכויות שמורות.
          </p>
          <p className="text-white/30 text-[10px] font-bold tracking-widest uppercase">
            עיצוב אירועי יוקרה על ידי מומחים
          </p>
        </div>
      </div>
    </footer>
  )
}
