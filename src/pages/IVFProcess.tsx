import useScrollAnimation from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Initial Consultation",
    duration: "Week 1",
    img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&q=80&fit=crop",
    desc: "Your journey begins with a warm, unhurried consultation with Dr. Meera Shah. We review your complete medical history, previous treatments, lifestyle factors, and your personal goals.",
    details: ["Complete medical history review", "Discussion of previous fertility treatments", "Lifestyle and wellness assessment", "Setting realistic expectations and a personalised plan"],
    color: "bg-teal/10 border-teal/20",
  },
  {
    num: "02",
    title: "Fertility Testing",
    duration: "Week 1–2",
    img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&q=80&fit=crop",
    desc: "A comprehensive panel of tests to map your fertility profile precisely. This guides every aspect of your personalised treatment protocol.",
    details: ["AMH and FSH hormonal blood tests", "Antral follicle count via ultrasound", "Comprehensive semen analysis for the partner", "Thyroid, vitamin D, and metabolic screening"],
    color: "bg-secondary border-secondary",
  },
  {
    num: "03",
    title: "Ovarian Stimulation",
    duration: "Days 2–12",
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&fit=crop",
    desc: "You receive a personalised hormone injection protocol designed around your ovarian reserve and response. Our nurses guide you through self-injection with full support.",
    details: ["Daily injections for 10–14 days", "Regular ultrasound monitoring every 2–3 days", "Blood hormone level tracking", "Protocol adjustments for optimal response"],
    color: "bg-teal/10 border-teal/20",
  },
  {
    num: "04",
    title: "Egg Retrieval",
    duration: "Day 14–16",
    img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80&fit=crop",
    desc: "A gentle procedure performed under mild intravenous sedation. Using transvaginal ultrasound guidance, mature eggs are retrieved from the follicles. You're awake within an hour.",
    details: ["35–36 hours after trigger injection", "Performed under conscious sedation", "Takes 20–30 minutes", "Discharged the same day with rest advised"],
    color: "bg-secondary border-secondary",
  },
  {
    num: "05",
    title: "Fertilisation in the Lab",
    duration: "Day 14–19",
    img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80&fit=crop",
    desc: "In our world-class embryology lab, eggs are fertilised by sperm (either naturally in IVF or through ICSI). Embryos are cultured in time-lapse incubators for 3–5 days.",
    details: ["Conventional IVF or ICSI fertilisation", "24-hour embryo development check", "Time-lapse monitoring every 15 minutes", "AI-assisted embryo grading on Day 3 and 5"],
    color: "bg-teal/10 border-teal/20",
  },
  {
    num: "06",
    title: "Embryo Transfer",
    duration: "Day 17–21",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80&fit=crop",
    desc: "The best quality embryo is gently placed into your uterus using a soft catheter. No sedation needed — the procedure takes 10 minutes and is generally painless.",
    details: ["Fresh or frozen embryo transfer", "Ultrasound-guided for precision", "No anaesthesia required", "Rest for 30 minutes post-procedure"],
    color: "bg-secondary border-secondary",
  },
  {
    num: "07",
    title: "Pregnancy Test",
    duration: "Day 28–30",
    img: "https://images.unsplash.com/photo-1544991875-5dc1b05f5c5a?w=600&q=80&fit=crop",
    desc: "14 days after transfer, a blood beta-hCG test gives you the news. Our team is with you throughout — emotionally and medically — whatever the result.",
    details: ["Highly sensitive beta-hCG blood test", "Confirmation ultrasound if positive", "Continued support if a repeat cycle is needed", "Emotional counselling provided regardless of outcome"],
    color: "bg-teal/10 border-teal/20",
  },
];

const IVFProcess = () => {
  useScrollAnimation();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-background px-6">
        <div className="max-w-4xl mx-auto text-center reveal">
          <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Understanding Your Journey</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-6">
            The IVF Process
          </h1>
          <p className="font-sans text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            We believe that understanding every step of your fertility journey reduces anxiety and builds confidence. Here is what to expect — step by step, with care at every stage.
          </p>
        </div>

        {/* Timeline Overview */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-16 right-16 h-0.5 bg-border" />
            <div className="grid grid-cols-3 md:grid-cols-7 gap-4">
              {steps.map((step, i) => (
                <a
                  key={i}
                  href={`#step-${step.num}`}
                  className={`reveal flex flex-col items-center text-center cursor-pointer group`}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-teal flex items-center justify-center mb-3 relative z-10 group-hover:bg-teal transition-colors shadow-soft">
                    <span className="font-serif text-base font-semibold text-teal group-hover:text-white transition-colors">{step.num}</span>
                  </div>
                  <p className="font-sans text-xs font-medium text-foreground/70 leading-tight">{step.title}</p>
                  <p className="font-sans text-[10px] text-muted-foreground mt-1">{step.duration}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Step Details */}
      {steps.map((step, i) => (
        <section
          key={step.num}
          id={`step-${step.num}`}
          className={`py-20 px-6 ${i % 2 === 0 ? "bg-white" : "bg-background"}`}
        >
          <div className="max-w-6xl mx-auto">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? "lg:[direction:rtl]" : ""}`}>
              <div className={`reveal ${i % 2 !== 0 ? "lg:[direction:ltr]" : ""}`}>
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full rounded-2xl shadow-card object-cover aspect-[4/3]"
                />
              </div>
              <div className={`reveal reveal-delay-2 ${i % 2 !== 0 ? "lg:[direction:ltr]" : ""}`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-teal flex items-center justify-center shadow-teal">
                    <span className="font-serif text-xl font-semibold text-white">{step.num}</span>
                  </div>
                  <div>
                    <span className="font-sans text-xs text-teal font-medium uppercase tracking-wider">{step.duration}</span>
                    <h2 className="font-serif text-3xl text-foreground font-light">{step.title}</h2>
                  </div>
                </div>
                <p className="font-sans text-muted-foreground leading-relaxed text-base mb-8">{step.desc}</p>
                <ul className="space-y-3">
                  {step.details.map((d, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-teal/15 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-teal block" />
                      </span>
                      <span className="font-sans text-sm text-foreground/80">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 bg-teal px-6">
        <div className="max-w-3xl mx-auto text-center reveal">
          <h2 className="font-serif text-4xl md:text-5xl text-white font-light mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="font-sans text-white/80 text-lg mb-10">
            Let Dr. Meera Shah and the NovaLife team guide you through every step with expertise and compassion.
          </p>
          <Link
            to="/book-consultation"
            className="inline-flex items-center gap-2 bg-white text-teal px-8 py-4 rounded-full font-semibold font-sans text-base hover:bg-ivory transition-all shadow-xl"
          >
            Book Your First Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default IVFProcess;
