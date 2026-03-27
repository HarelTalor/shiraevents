import { MessageCircle, Instagram, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Playfair_Display } from "next/font/google"

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"] })

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden" dir="rtl">
      {/* Decorative Brand Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -ml-20 opacity-[0.03] select-none pointer-events-none hidden lg:block">
        <span className="text-[20rem] font-black leading-none">SHIRA</span>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-right">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="space-y-10">
            <div>
              <h3 className="text-primary font-black uppercase tracking-[0.3em] text-sm mb-6">Contact Us</h3>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-8 leading-tight tracking-tighter uppercase uppercase">
                בואו נתכנן את ה-<span className="text-primary italic">וואו</span> הבא שלכם
              </h2>
              <p className="text-xl text-foreground/60 font-medium leading-relaxed max-w-xl">
                מוכנים להפוך את האירוע שלכם ליצירת אומנות? השאירו פרטים או צרו קשר ישיר ונתחיל ליצור קסם.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <Button asChild size="lg" className="rounded-full h-20 px-10 gap-4 bg-primary hover:bg-primary/90 text-white shadow-2xl transition-all hover:scale-105 active:scale-95 group">
                <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972547429766"}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={32} className="group-hover:rotate-12 transition-transform" />
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-2xl font-black">דברו איתנו בוואטסאפ</span>
                    <span className="text-sm opacity-80 font-bold">מענה מהיר לכל שאלה</span>
                  </div>
                </a>
              </Button>

              <div className="grid grid-cols-2 gap-6">
                <Button asChild variant="outline" size="lg" className="rounded-full h-16 gap-3 border-foreground/10 hover:bg-foreground hover:text-white transition-all text-lg font-bold">
                  <a href="https://instagram.com/shira_balloons" target="_blank" rel="noopener noreferrer">
                    <Instagram size={24} />
                    אינסטגרם
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full h-16 gap-3 border-foreground/10 hover:bg-foreground hover:text-white transition-all text-lg font-bold">
                  <a href={`tel:+${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972547429766"}`}>
                    <Phone size={24} />
                    התקשרו
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 p-12 md:p-16 rounded-[4rem] border border-border/50 shadow-sm relative group overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-1000" />
            <div className="relative space-y-6">
               <h4 className="text-2xl font-black text-foreground mb-2 whitespace-nowrap">בואו נדבר</h4>
               <div className="space-y-4">
                 <div>
                   <p className="text-primary font-black uppercase text-[10px] tracking-widest mb-1">Address</p>
                   <p className="text-lg font-bold text-foreground">שירות בפריסה ארצית</p>
                 </div>
                 <div>
                   <p className="text-primary font-black uppercase text-[10px] tracking-widest mb-1">Email</p>
                   <p className="text-lg font-bold text-foreground">shira_balloons@gmail.com</p>
                 </div>
               </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  )
}
