import { AlertTriangle, UserX, BookX, Bot } from "lucide-react";

const pains = [
  { icon: AlertTriangle, title: "Beyond Classroom Education", desc: "Hospitality is lived through real interactions, practical learning, and industry exposure." },
  { icon: Bot, title: "Personality Matters", desc: "Your spoken English, confidence, appearance, etiquette, and attitude shape your future." },
  { icon: UserX, title: "Learn From The Industry", desc: "Train under hospitality professionals inside a real 5-star hotel ecosystem." },
  { icon: BookX, title: "Career-Focused Selection", desc: "This is not mass admission. We identify students with potential to lead." },
];

const PainPoints = () => {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* =========================================================================
          1. CALLOUT SHOWCASE SECTION (INDIA'S NEXT 100)
          ========================================================================= */}
      <section className="bg-cream py-16 sm:py-24 px-4 select-none">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          
          {/* Header Typography */}
          <p className="font-display text-xl sm:text-3xl lg:text-4xl tracking-[0.15em] text-navy font-medium uppercase mb-1">
            We Are Identifying
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl tracking-[0.1em] text-navy font-bold uppercase mb-2">
            India's Next
          </h1>
          
          {/* ==========================================
              MATCHED HERO GRAPHIC: 100 HOTELIERS
             ========================================== */}
          <div className="relative flex items-center justify-center w-full max-w-2xl min-h-[14rem] sm:min-h-[24rem] lg:min-h-[28rem] my-2">
            
            {/* The giant backdrop typography "100" with tucked-in letter spacing */}
            <div className="font-display font-bold text-navy leading-none tracking-[-0.01em] text-[10rem] sm:text-[18rem] lg:text-[30rem]">
              100
            </div>
            
            {/* Perfectly Centered Intersecting Badge Block */}
            <div className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 bg-navy px-4 py-1.5 sm:px-8 sm:py-2.5 rounded-sm shadow-luxury border border-navy z-10">
              <span className="font-display tracking-[0.60em] text-sm sm:text-3xl lg:text-4xl text-gradient-gold font-bold block whitespace-nowrap">
                HOTELIERS
              </span>
            </div>
          </div>

          {/* Taglines & Badge */}
          <p className="text-lg sm:text-2xl lg:text-3xl text-navy mt-4 font-sans tracking-wide">
            Not Everyone Gets In. <span className="font-extrabold">Only the Exceptional Do.</span>
          </p>
          
          <div className="inline-block mt-8 bg-navy px-6 py-3.5 sm:px-10 sm:py-4 rounded-full shadow-md border border-navy">
            <span className="text-sm sm:text-lg lg:text-xl text-white font-medium tracking-wide block">
              Selection through an{" "}
              <span className="text-gradient-gold font-bold">All India Entrance Exam</span>
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. CORE PAIN POINTS GRID SECTION
          ========================================================================= */}
      <section className="py-20 sm:py-28 bg-section-gradient border-t border-border/40">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <div className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-4">FOR AMBITIOUS STUDENTS</div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-navy mb-5">
              One Step Towards a Brighter <em className="not-italic text-gradient-gold">Future</em>?
            </h2>
            <p className="text-muted-foreground text-lg">
              The Hospitality Industry Doesn’t Just Need Degrees. It Needs Personality.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pains.map((p) => (
              <div
                key={p.title}
                className="group bg-card border border-border rounded-xl p-7 shadow-card-soft hover:shadow-elegant hover:border-gold/40 transition-smooth"
              >
                <div className="h-12 w-12 rounded-lg bg-navy/5 group-hover:bg-gold-gradient flex items-center justify-center mb-5 transition-smooth">
                  <p.icon className="h-6 w-6 text-navy group-hover:text-navy-deep transition-smooth" />
                </div>
                <h3 className="font-display text-xl text-navy mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <div className="gold-divider-thick mx-auto mb-6" />
            <p className="font-display text-2xl sm:text-3xl text-navy">
              <em className="not-italic text-gradient-gold">A-Star Academy — </em> By The Industry. Of The Industry. For The Industry.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PainPoints;
