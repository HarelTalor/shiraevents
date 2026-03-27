'use client'

import Image from "next/image"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  { id: 1, title: "שם שירות 1", description: "תיאור קצר וקולע של השירות המוצע כאן בצורה אלגנטית ומקצועית.", image: "/images/gallery-5.jpg" },
  { id: 2, title: "שם שירות 2", description: "תיאור קצר וקולע של השירות המוצע כאן בצורה אלגנטית ומקצועית.", image: "/images/gallery-5.jpg" },
  { id: 3, title: "שם שירות 3", description: "תיאור קצר וקולע של השירות המוצע כאן בצורה אלגנטית ומקצועית.", image: "/images/gallery-5.jpg" },
  { id: 4, title: "שם שירות 4", description: "תיאור קצר וקולע של השירות המוצע כאן בצורה אלגנטית ומקצועית.", image: "/images/gallery-5.jpg" },
  { id: 5, title: "שם שירות 5", description: "תיאור קצר וקולע של השירות המוצע כאן בצורה אלגנטית ומקצועית.", image: "/images/gallery-5.jpg" },
  { id: 6, title: "שם שירות 6", description: "תיאור קצר וקולע של השירות המוצע כאן בצורה אלגנטית ומקצועית.", image: "/images/gallery-5.jpg" },
  { id: 7, title: "שם שירות 7", description: "תיאור קצר וקולע של השירות המוצע כאן בצורה אלגנטית ומקצועית.", image: "/images/gallery-5.jpg" },
  { id: 8, title: "שם שירות 8", description: "תיאור קצר וקולע של השירות המוצע כאן בצורה אלגנטית ומקצועית.", image: "/images/gallery-5.jpg" },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-background/50" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 leading-tight uppercase tracking-tighter">
            שירותי עיצוב <span className="text-primary italic">פרימיום</span>
          </h2>
          <p className="text-lg text-foreground/50 font-medium leading-relaxed">
            אנחנו מציעים פתרונות עיצוב יצירתיים המשלבים אומנות ויוקרה לכל סוגי האירועים.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-4 mb-20 px-4">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group relative overflow-hidden p-4 md:p-8 rounded-[2rem] md:rounded-[3rem] border border-border/30 transition-all duration-700 hover:shadow-2xl flex flex-row items-center gap-4 md:gap-16 ${
                index % 2 === 0 
                  ? "bg-white" 
                  : "bg-primary/[0.03] border-primary/5 md:flex-row-reverse"
              }`}
            >
              {/* Image Side - Compact on Mobile */}
              <div className="flex-shrink-0 w-20 h-20 md:w-1/3 md:aspect-[4/3] relative rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-lg group-hover:scale-[1.05] transition-transform duration-700">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Content Side */}
              <div className="flex-1 text-right space-y-1 md:space-y-4">
                <div className="hidden md:inline-block p-1 px-3 bg-primary/10 rounded-full">
                  <Sparkles size={14} className="text-primary" />
                </div>
                <h3 className="text-lg md:text-3xl lg:text-4xl font-black text-foreground tracking-tight group-hover:text-primary transition-colors leading-tight">{service.title}</h3>
                <p className="text-foreground/60 text-xs md:text-lg lg:text-xl font-bold leading-relaxed line-clamp-2 md:line-clamp-none">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="rounded-full px-12 py-7 text-xl font-black bg-primary text-white shadow-xl hover:scale-105 transition-all">
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972547429766"}`} target="_blank" rel="noopener noreferrer">
              התחילו לתכנן את האירוע
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
