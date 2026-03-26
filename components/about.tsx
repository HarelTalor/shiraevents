import { Sparkles, Heart, Award } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "יצירתיות ללא גבולות",
    description: "כל עיצוב מותאם אישית לחזון שלכם, עם תשומת לב לכל פרט.",
    emoji: "✨",
  },
  {
    icon: Heart,
    title: "תשוקה לאמנות",
    description: "אנחנו אוהבים את מה שאנחנו עושים וזה בא לידי ביטוי בכל יצירה.",
    emoji: "💕",
  },
  {
    icon: Award,
    title: "איכות ללא פשרות",
    description: "משתמשים רק בחומרים איכותיים ביותר לתוצאות מרהיבות.",
    emoji: "🏆",
  },
]

export function About() {
  return (
    <section id="about" className="py-16 md:py-20 bg-primary/5 border-y border-primary/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-4 group">
              <div className="text-3xl mt-0.5 group-hover:scale-125 transition-transform duration-300">
                {feature.emoji}
              </div>
              <div>
                <h3 className="font-bold text-foreground text-base mb-1">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
