import { MessageCircle, Instagram, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-primary/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl p-8 md:p-16 shadow-xl border border-primary/10 text-center">
            <div className="text-5xl mb-4">🎈🎉🎊</div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              בואו ניצור ביחד
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto">
              מוכנים להפוך את האירוע שלכם לחגיגה בלתי נשכחת?{" "}
              צרו איתנו קשר עכשיו ונתחיל לתכנן את העיצוב המושלם עבורכם.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button asChild size="lg" className="rounded-full px-8 gap-2 w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972500000000"}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={20} />
                  וואטסאפ
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 gap-2 w-full sm:w-auto border-primary/30 text-primary hover:bg-primary/10">
                <a href="https://instagram.com/shira_balloons" target="_blank" rel="noopener noreferrer">
                  <Instagram size={20} />
                  אינסטגרם
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 gap-2 w-full sm:w-auto border-primary/30 text-primary hover:bg-primary/10">
                <a href={`tel:+${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972500000000"}`}>
                  <Phone size={20} />
                  התקשרו עכשיו
                </a>
              </Button>
            </div>


          </div>
        </div>
      </div>
    </section>
  )
}
