'use client'

import { useState, useEffect } from "react"
import Image from "next/image"
import { X, Instagram, ExternalLink } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { createPortal } from "react-dom"

const galleryImages = [
  { id: 1, src: "/images/gallery-1.jpg", alt: "עיצוב קיר בלונים יוקרתי", caption: "עיצוב שמשדרג כל חגיגה ✨", likes: "3,450", comments: "182" },
  { id: 2, src: "/images/new-gallery-1.png", alt: "קיר בלונים ורוד וזהב", caption: "יוקרה בכל פרט ופרט 💕", likes: "4,120", comments: "245" },
  { id: 3, src: "/images/gallery-3.jpg", alt: "בלונים לאירוע חברה", caption: "טאץ' ייחודי שמקפיץ את החלל 🎈", likes: "1,845", comments: "92" },
  { id: 4, src: "/images/gallery-4.jpg", alt: "עיצוב כניסה מרשים", caption: "אווירה בלתי נשכחת עם עיצוב מדויק 🌟", likes: "2,674", comments: "185" },
  { id: 5, src: "/images/new-gallery-2.png", alt: "בלוני בועה עם נוצות", caption: "קלילות ואלגנטיות 🎈", likes: "3,890", comments: "198" },
  { id: 6, src: "/images/gallery-6.jpg", alt: "קשת בלונים חגיגית", caption: "עיצוב מושלם שמוסיף חמימות ✨", likes: "3,124", comments: "156" },
  { id: 7, src: "/images/gallery-5.jpg", alt: "עיצוב יוקרתי", caption: "השראה לכל אירוע 📸", likes: "2,891", comments: "210" },
  { id: 8, src: "/images/gallery-1.jpg", alt: "סידור בלונים פרימיום", caption: "לעצב את השמחה שלכם 💖", likes: "2,315", comments: "142" },
  { id: 9, src: "/images/gallery-3.jpg", alt: "אומנות בבלונים", caption: "דיוק ויוקרה 🎈", likes: "1,920", comments: "105" },
]

export function Gallery() {
  const [selected, setSelected] = useState(galleryImages[0])
  const [showLightbox, setShowLightbox] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-6 tracking-tighter uppercase">
            גלריית <span className="text-primary italic">ההשראה</span> שלנו
          </h2>
          <p className="text-lg text-foreground/50 font-medium leading-relaxed mb-8">
            כל עיצוב הוא סיפור של שמחה ואומנות.
          </p>
          <a
            href="https://instagram.com/shira_balloons"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-foreground text-white px-8 py-4 rounded-full text-sm font-bold hover:bg-primary transition-all shadow-xl group"
          >
            <Instagram size={20} />
            @shira_balloons
            <ExternalLink size={16} className="opacity-40 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        {/* Gallery Grid - 1 big, 2 small repeating */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[150px] md:auto-rows-[250px]">
          {galleryImages.map((image, index) => {
            const isBig = index % 3 === 0;
            return (
              <ScrollReveal 
                key={image.id + index} 
                type="pop" 
                delay={index * 100}
                className={`${isBig ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}`}
              >
                <button
                  onClick={() => {
                    setSelected(image)
                    setShowLightbox(true)
                  }}
                  className="group relative w-full h-full rounded-[2.5rem] overflow-hidden cursor-pointer shadow-luxe hover:scale-[1.02] transition-all duration-700 bg-muted focus:outline-none"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 text-right">
                    <p className={`text-white font-black leading-tight mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ${isBig ? "text-xl" : "text-sm"}`}>{image.caption}</p>
                    <div className="flex items-center gap-4 text-white/60 text-[10px] font-bold uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      <span>♥ {image.likes}</span>
                      <span>💬 {image.comments}</span>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {showLightbox && mounted && createPortal(
        <div
          className="fixed inset-0 z-[100] bg-foreground/95 backdrop-blur-3xl flex items-center justify-center p-4"
          onClick={() => setShowLightbox(false)}
        >
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-8 right-8 text-white hover:rotate-90 transition-transform duration-500"
          >
            <X size={40} />
          </button>

          <div
            className="bg-white rounded-[3rem] overflow-hidden max-w-4xl w-full shadow-[0_50px_100px_rgba(0,0,0,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-square md:aspect-video bg-muted overflow-hidden">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-10 flex items-center justify-between text-right">
              <div>
                <p className="text-foreground font-black text-xl mb-1">@shira_balloons</p>
                <p className="text-foreground/60 text-lg font-medium">{selected.caption}</p>
              </div>
              <Instagram className="text-primary" size={32} />
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
