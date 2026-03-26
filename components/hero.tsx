import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowDown, Sparkles, Star } from "lucide-react"
import { Playfair_Display } from "next/font/google"

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"] })

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Full-bleed Background Image (From Version 2) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/demo-balloons.png"
          alt="עיצוב בלונים יוקרתי של שירה אירועים"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/35" />
        {/* Blend seamlessly into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </div>

      {/* Content (From Version 1) */}
      <div className="relative z-10 container mx-auto px-6 text-center pt-24">
        {/* Laya Brand Title - Absolute positioning so it doesn't push the badge down */}
        <div className="absolute -top-10 md:-top-16 lg:-top-24 left-1/2 -translate-x-1/2 w-full animate-fade-up">
          <h2 
            className={`text-6xl md:text-7xl lg:text-[7rem] text-white font-medium tracking-[0.25em] drop-shadow-xl ${playfair.className}`}
          >
            SHIRA BALLOONS
          </h2>
        </div>

        {/* Floating celebration badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-8 shadow-md">
          <Star size={14} className="text-white fill-white" />
          <span className="text-sm font-semibold text-white tracking-wide">עיצוב בלונים יוקרתי לאירועים</span>
          <Star size={14} className="text-white fill-white" />
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-balance tracking-tight leading-tight">
          <span className="block mb-2 drop-shadow-sm">יוצרים קסם</span>
          <span
            className="block drop-shadow-md"
            style={{
              background: "linear-gradient(135deg, #f5a882 0%, #ffffff 50%, #f5a882 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            לרגעים שלכם ✨
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed text-pretty drop-shadow-sm">
          עיצוב קירות מותאמים אישית ובלונים יוקרתיים לכל אירוע.{" "}
          אנחנו יוצרים אווירה של שמחה וקסם עם מוצרים איכותיים שיהפכו את האירוע שלכם לבלתי נשכח.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="rounded-full px-8 text-lg shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground border-0">
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972500000000"}`} target="_blank" rel="noopener noreferrer">
              דברו איתנו בוואטסאפ
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-lg bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white hover:text-primary transition-colors">
            <a href="#gallery">צפו בעבודות שלנו</a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#gallery">
          <ArrowDown className="text-white/80 hover:text-white transition-colors" size={32} />
        </a>
      </div>
    </section>
  )
}
