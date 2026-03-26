'use client'

import Image from "next/image"
import { useState, useEffect } from "react"
import { Instagram, ExternalLink, X } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { createPortal } from "react-dom"

const galleryImages = [

  {
    id: 1,
    src: "/images/demo-balloons.png",
    alt: "עיצוב בלונים מרהיב - שירה אירועים",
    caption: "עיצוב שמשדרג כל חגיגה ✨",
    likes: "3,450",
    comments: "182"
  },
  {
    id: 2,
    src: "/images/demo-balloons.png",
    alt: "סידור בלונים בצבעי קרם",
    caption: "תוספת אלגנטית ומיוחדת 💕",
    likes: "2,041",
    comments: "118"
  },
  {
    id: 3,
    src: "/images/demo-balloons.png",
    alt: "מעמד בלונים מעוצב",
    caption: "טאצ' ייחודי שמקפיץ את החלל 🎈",
    likes: "1,845",
    comments: "92"
  },
  {
    id: 4,
    src: "/images/demo-balloons.png",
    alt: "עיצוב בלונים יוקרתי",
    caption: "אווירה בלתי נשכחת עם עיצוב מדויק 🌟",
    likes: "2,674",
    comments: "185"
  },
  {
    id: 5,
    src: "/images/demo-balloons.png",
    alt: "עיצוב קיר בלונים",
    caption: "שילוב צבעים מושלם 🎈",
    likes: "1,920",
    comments: "105"
  },
  {
    id: 6,
    src: "/images/demo-balloons.png",
    alt: "קשת בלונים חגיגית ליומולדת",
    caption: "עיצוב מושלם שמוסיף חמימות ושמחה לכל אירוע ✨",
    likes: "3,124",
    comments: "156"
  },
  {
    id: 7,
    src: "/images/demo-balloons.png",
    alt: "הצעת נישואין מרגשת",
    caption: "הרגע המיוחד שלכם בעיצוב בלתי נשכח 💍",
    likes: "4,832",
    comments: "390"
  },
  {
    id: 8,
    src: "/images/demo-balloons.png",
    alt: "קיר בלונים קלאסי",
    caption: "תוספת מדהימה לאירוע שלכם 🌟",
    likes: "2,150",
    comments: "134"
  },
  {
    id: 9,
    src: "/images/demo-balloons.png",
    alt: "קיר צילום מבלונים",
    caption: "הרקע המושלם לתמונות שלכם 📸",
    likes: "2,891",
    comments: "210"
  },
  {
    id: 10,
    src: "/images/demo-balloons.png",
    alt: "קשת בלונים יפהפייה",
    caption: "לעצב את השמחה שלכם 💖",
    likes: "2,315",
    comments: "142"
  },
  {
    id: 11,
    src: "/images/demo-balloons.png",
    alt: "הצעת נישואין רומנטית",
    caption: "רגעים של קסם ואהבה טהורה 💍",
    likes: "4,521",
    comments: "342"
  }
]

export function Gallery() {
  const [selected, setSelected] = useState(galleryImages[0])
  const [showLightbox, setShowLightbox] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="gallery" className="py-20 md:py-28 section-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
            גלריית עבודות
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            כל עיצוב הוא סיפור של שמחה ויופי. בואו נראה כמה חגיגות מזכרות שיצרנו
          </p>
          <a
            href="https://instagram.com/shira_balloons"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-3 rounded-full text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors shrink-0"
          >
            <Instagram size={18} />
            @shira_balloons
            <ExternalLink size={14} className="opacity-60" />
          </a>
        </div>

        {/* Gallery Grid */}
        <div className="mb-12 space-y-4">
          {[
            { row: [0], span: "full" },          // Row 1: image 0 (1 square)
            { row: [1, 2], span: "half" },       // Row 2: images 1-2 (2 squares)
            { row: [3], span: "full" },          // Row 3: image 3 (1 square)
            { row: [4, 5], span: "half" },       // Row 4: images 4-5 (2 squares)
            { row: [6], span: "full" },          // Row 5: image 6 (1 square)
            { row: [7, 8], span: "half" },       // Row 6: images 7-8 (2 squares)
            { row: [9, 10], span: "half" },      // Row 7: images 9-10 (2 squares)
          ].map((rowConfig, rowIndex) => (
            <div
              key={rowIndex}
              className={rowConfig.span === "full" ? "w-full" : "grid grid-cols-2 gap-4"}
            >
              {rowConfig.row.map((imageIndex) => {
                const image = galleryImages[imageIndex]
                return (
                  <ScrollReveal key={image.id} type="pop" delay={(imageIndex % 3) * 150}>
                    <button
                      onClick={() => {
                        setSelected(image)
                        setShowLightbox(true)
                      }}
                      className="group block w-full rounded-xl overflow-hidden bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shadow-sm hover:shadow-xl transition-shadow duration-300"
                    >
                      {/* padding-top:100% forces a square regardless of content */}
                      <div className="relative w-full" style={{ paddingTop: "100%" }}>
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                          <p className="text-white text-sm font-semibold line-clamp-2 mb-2">{image.caption}</p>
                          <div className="flex items-center gap-4 text-white text-xs">
                            <span>♥ {image.likes}</span>
                            <span>💬 {image.comments}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </ScrollReveal>
                )
              })}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <a
            href="https://instagram.com/shira_balloons"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold text-sm underline underline-offset-4 hover:text-foreground transition-colors"
          >
            <Instagram size={16} />
            עקבו אחרינו באינסטגרם לעוד השראה
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {showLightbox && mounted && createPortal(
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setShowLightbox(false)}
        >
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-4 right-4 text-white hover:bg-white/10 p-2 rounded-full transition-colors"
            aria-label="סגור"
          >
            <X size={24} />
          </button>

          <div
            className="bg-background rounded-xl overflow-hidden max-w-2xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-muted overflow-hidden w-full" style={{ paddingTop: "100%" }}>
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5 flex items-center justify-between">
              <div>
                <p className="text-foreground font-semibold text-sm">@shira_balloons</p>
                <p className="text-muted-foreground text-sm mt-0.5">{selected.caption}</p>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
