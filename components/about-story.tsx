export function AboutStory() {
  return (
    <section id="about-story" className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-b from-white via-pink-50/30 to-white" dir="rtl">
      {/* Decorative blurred background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 rounded-full bg-primary/10 blur-[80px]" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-secondary/80 blur-[100px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center bg-white/60 backdrop-blur-xl p-8 md:p-14 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/80">
          <div className="text-4xl mb-4">🌸</div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            אודות
          </h2>
          <div className="w-16 h-1 bg-primary/40 rounded-full mx-auto mb-8" />
          <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
            <p className="text-xl text-foreground font-semibold">
              היי, אני שירה 🙋🏻‍♀️
            </p>
            <p>
              אמא, חובבת עיצוב, מכורה לבלונים
              <br />
              ובאופן כללי – מתרגשת מההתרגשות שלכם 😅🎈
            </p>
            <p className="text-2xl font-bold text-primary">
              הקמתי את SHIRA BALLOONS 💫
            </p>
            <p>
              כי אין דבר שאני אוהבת יותר מליצור שמחות, רגעים מרגשים
              <br />
              ואנשים שעומדים מול הקיר ואומרים: ״וואו!!״ 🥹✨
            </p>
            <p>
              כל עיצוב נעשה מהלב, בהתאמה אישית,
              <br />
              עם ירידה לפרטים הקטנים
              <br />
              וכן… גם שינויים של הרגע האחרון – עד שכולם מרוצים 😌
            </p>
            <p className="font-semibold text-foreground text-xl">
              שלחו לי עיצוב חלומי –<br />ואדאג להפוך אותו למציאות 🎉💫
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
