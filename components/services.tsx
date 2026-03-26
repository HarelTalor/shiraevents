import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    number: "01",
    emoji: "🎉",
    title: "קיר מעוצב לימי הולדת",
    description: "חגיגה בלתי נשכחת עם קיר בלונים שמותאם אישית לילד או לילדת יום ההולדת. מושלם לתמונות ולזיכרונות מתוקים.",
  },
  {
    number: "02",
    emoji: "🧸",
    title: "עיצוב קיר ברית",
    description: "עיצוב עדין ומרגש לרגל הולדת הבן או הבת. עיצובים רכים שמכניסים אהבה וחום לאירוע המיוחד שלכם.",
  },
  {
    number: "03",
    emoji: "✨",
    title: "עיצוב בר\\בת מצווה",
    description: "חוגגים גיל מצוות בסטייל! עיצוב מותאם לנושא האירוע שישדרג את החלל וישאיר את האורחים פעורי פה.",
  },
  {
    number: "04",
    emoji: "💍",
    title: "הצעות נישואין",
    description: "עיצוב רומנטי ומרגש להצעת נישואים בלתי נשכחת. קישוטי בלונים, פרחים ותאורה שיהפכו את הרגע לקסום.",
  },
  {
    number: "05",
    emoji: "💎",
    title: "כל עיצוב להפוך מסיבה ליוקרתית יותר",
    description: "הטאצ'ים הקטנים שעושים את ההבדל הגדול. עיצוב שמשדרג כל חגיגה אלגנטית, אירוע חברה או מסיבה פרטית לבלתי רגילה.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
            השירותים שלנו
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            מגוון רחב של שירותי עיצוב בלונים וקירות לכל סוגי האירועים
          </p>
        </div>

        <div className="space-y-2">
          {services.map((service) => (
            <div
              key={service.number}
              className="group border-b border-border pb-6 pt-6 cursor-pointer rounded-2xl px-4 hover:bg-primary/5 transition-colors duration-300"
            >
              <div className="flex items-start gap-6 md:gap-10">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{service.emoji}</span>
                  <span className="text-sm font-bold text-primary/40 group-hover:text-primary transition-colors tabular-nums">{service.number}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-2xl">
                    {service.description}
                  </p>
                </div>
                <ArrowLeft className="text-muted-foreground group-hover:text-primary group-hover:-translate-x-2 transition-all mt-2 hidden md:block" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Button asChild size="lg" className="rounded-full px-10 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg text-base">
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972500000000"}`} target="_blank" rel="noopener noreferrer">
              קבלו הצעת מחיר
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
