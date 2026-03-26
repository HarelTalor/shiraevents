import Link from "next/link"
import Image from "next/image"
import { Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
              <span className="text-2xl font-bold tracking-wider text-background">SHIRA BALLOONS</span>
            </Link>
            <p className="text-background/70 leading-relaxed">
              עיצוב קירות ובלונים יוקרתיים לאירועים וחגיגות. יוצרים אווירה של שמחה וקסם. 🎈
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">קישורים מהירים</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#about" className="text-background/70 hover:text-primary transition-colors">אודות</Link>
              <Link href="#services" className="text-background/70 hover:text-primary transition-colors">שירותים</Link>
              <Link href="#gallery" className="text-background/70 hover:text-primary transition-colors">גלריה</Link>
              <Link href="#contact" className="text-background/70 hover:text-primary transition-colors">צור קשר</Link>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">עקבו אחרינו ✨</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/shira_balloons"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="אינסטגרם"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972500000000"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="וואטסאפ"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} שירה אירועים. כל הזכויות שמורות.
          </p>
          <p className="text-background/50 text-sm">
            עוצב באהבה עבור לקוחותינו 💕
          </p>
        </div>
      </div>
    </footer>
  )
}
