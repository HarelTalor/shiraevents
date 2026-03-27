'use client'

import { Check } from "lucide-react"

export function AboutStory() {
  return (
    <section id="about" className="py-24 bg-background overflow-hidden" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          
          {/* Header */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-4 leading-tight uppercase tracking-tighter">
              אומנות הבלונים של <span className="text-primary italic">SHIRA BALLOONS</span>
            </h2>
            <div className="w-16 h-1 bg-primary/20 rounded-full mx-auto" />
          </div>
          
          {/* Content */}
          <div className="space-y-8 text-lg text-foreground/60 leading-relaxed font-bold max-w-3xl mx-auto">
            <p>
              שירה בלונים (SHIRA BALLOONS) הוקמה מתוך תשוקה ליצור רגעים בלתי נשכחים דרך צבע, צורה ואומנות בתנועה.
              אנחנו לא רק מעצבים בבלונים – אנחנו יוצרים חוויות ויזואליות שמרגשות את האורחים שלכם מהרגע הראשון.
            </p>
            <p className="text-base font-medium opacity-80">
              המומחיות שלנו היא בשילוב מושלם בין יוקרה לפסטורליה, תוך שימוש בחומרים האיכותיים ביותר בשוק כדי להבטיח שכל עיצוב ייראה מושלם לאורך כל האירוע.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              "עיצוב פרימיום מותאם אישית",
              "חומרים איכותיים ועמידים",
              "דיוק וירידה לפרטים",
              "ניסיון עשיר באירועים"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-border/30">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="text-primary" size={14} />
                </div>
                <span className="font-bold text-foreground/70 text-sm italic">{item}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-12 pt-8">
            <div className="text-center">
              <span className="text-4xl font-black text-primary block">5+</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">שנות ניסיון</span>
            </div>
            <div className="text-center">
              <span className="text-4xl font-black text-foreground block">1K</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">אירועים שמחים</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
