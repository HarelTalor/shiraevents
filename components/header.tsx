"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Playfair_Display } from "next/font/google"

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"] })

const navItems = [
  { label: "ראשי", href: "#" },
  { label: "גלריה", href: "#gallery" },
  { label: "שירותים", href: "#services" },
  { label: "אודות", href: "#about" },
  { label: "צור קשר", href: "#contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-2">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity" onClick={(e) => !isHydrated && e.preventDefault()}>
            <span className={`text-2xl font-bold tracking-wider text-primary ${playfair.className}`}>SHIRA BALLOONS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
                onClick={(e) => !isHydrated && e.preventDefault()}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button asChild className="rounded-full px-6">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972500000000"}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                התייעצות בוואטסאפ
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "סגור תפריט" : "פתח תפריט"}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pt-6 pb-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors font-medium text-lg"
                onClick={(e) => {
                  if (!isHydrated) e.preventDefault()
                  setMobileMenuOpen(false)
                }}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="rounded-full mt-4">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972500000000"}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                התייעצות בוואטסאפ
              </a>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
