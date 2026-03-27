'use client'

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sparkles, ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-background">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gallery-4.jpg"
          alt="SHIRA BALLOONS - Luxury Event Design"
          fill
          className="object-cover object-[center_30%] blur-[1.5px] saturate-[1.4] brightness-[0.95] contrast-[1.1]"
          priority
        />
      </div>

      {/* Gradient Overlay - dark at bottom for text contrast, lighter at top to show image */}
      {/* Rich cinematic overlay — warm shimmer at top, deep dark at bottom */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/10 via-black/25 to-black/75" />
      <div className="absolute inset-0 z-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent" />

      {/* Bottom fade to page background */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background via-background/50 to-transparent z-0" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center justify-center h-full pb-16">

        {/* Brand Name - Luxury Serif */}
        <p className="font-serif italic text-white/90 tracking-[0.3em] text-3xl md:text-5xl lg:text-6xl mb-4 drop-shadow-lg">
          Shira Balloons
        </p>

        {/* Main Headline */}
        <h1 className="font-black text-white text-4xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-6 drop-shadow-[0_8px_32px_rgba(0,0,0,0.6)] uppercase">
          <span className="block">הופכים רגעים</span>
          <span className="text-primary italic drop-shadow-xl">לקסם בלתי נשכח</span>
        </h1>

        {/* Subheadline */}
        <p className="text-white/85 text-base md:text-xl font-semibold max-w-xl mx-auto mb-10 drop-shadow-md leading-relaxed">
          תכנון ועיצוב אירועי יוקרה, קירות בלונים ואומנות בתנועה.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center justify-center">
          <Button
            asChild
            size="lg"
            className="rounded-full px-10 py-6 md:px-14 md:py-8 text-base md:text-xl font-black border-0 text-white
              bg-gradient-to-r from-primary via-[#ffb7b9] to-primary bg-[length:200%_auto]
              hover:bg-right shadow-[0_12px_40px_rgba(229,152,155,0.55)]
              transition-all duration-500 hover:scale-105 active:scale-95
              group relative overflow-hidden"
          >
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972547429766"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <span className="relative z-10">הזמינו עיצוב פרימיום</span>
              <Sparkles className="relative z-10 group-hover:rotate-12 transition-transform" size={20} />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:animate-shine" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 py-6 md:px-10 md:py-8 text-sm md:text-base font-bold
              bg-white/10 backdrop-blur-md border-white/40 text-white
              hover:bg-white/20 transition-all duration-400"
          >
            <a href="#gallery">ראו את הגלריה</a>
          </Button>
        </div>
      </div>

      {/* Jumping Pink Arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-10 h-10 rounded-full bg-primary/25 backdrop-blur-sm flex items-center justify-center border border-primary/40">
          <ChevronDown className="text-primary" size={22} />
        </div>
      </div>

    </section>
  )
}
