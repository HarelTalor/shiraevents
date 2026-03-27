"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Instagram } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "ראשי", href: "#" },
  { label: "גלריה", href: "#gallery" },
  { label: "שירותים", href: "#services" },
  { label: "החזון", href: "#about" },
  { label: "צור קשר", href: "#contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-foreground/95 backdrop-blur-2xl py-3 border-b border-white/5 shadow-2xl" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="relative z-10 hover:opacity-80 transition-opacity">
            <div className="relative h-14 md:h-16 w-48 md:w-64 mix-blend-screen scale-125 origin-right">
              <Image
                src="/images/shira_logo_white.png"
                alt="SHIRA BALLOONS"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-bold tracking-widest uppercase transition-colors ${
                  isScrolled ? "text-white/70 hover:text-primary" : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <a 
              href="https://instagram.com/shira_balloons" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`transition-colors ${isScrolled ? "text-white/50 hover:text-white" : "text-white/70 hover:text-white"}`}
            >
              <Instagram size={20} />
            </a>
            <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 h-12 font-bold shadow-xl border-0">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972547429766"}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                הזמנת עיצוב
              </a>
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 right-0 bg-foreground backdrop-blur-3xl border-t border-white/5 transition-all duration-500 overflow-hidden ${
          mobileMenuOpen ? "max-h-screen opacity-100 py-10" : "max-h-0 opacity-0"
        }`}>
          <nav className="flex flex-col items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-white/80 hover:text-primary transition-colors font-bold text-2xl tracking-tighter"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="rounded-full mt-4 w-64 h-16 text-xl font-bold bg-primary text-white">
              <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972547429766"}`} target="_blank" rel="noopener noreferrer">
                שלחו וואטסאפ
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
