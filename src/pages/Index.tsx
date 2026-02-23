import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { ArrowRight, Star, ChevronLeft, ChevronRight, Shield, Award, Heart, Microscope } from "lucide-react";

const useCounter = (end: number, duration: number = 2000, suffix: string = "") => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return { count, ref };
};

const testimonials = [
  {
    name: "Priya & Arjun Sharma",
    location: "Andheri, Mumbai",
    text: "After 4 years of trying, we were losing hope. Dr. Meera Shah and the NovaLife team gave us our beautiful twin daughters. We will forever be grateful for their compassion and expertise.",
    result: "Twins via IVF, 2023",
    rating: 5,
  },
  {
    name: "Sunita & Rahul Kapoor",
    location: "Pune",
    text: "The entire journey felt so personal. Dr. Shah remembered every detail about our case. Today, our son is our miracle. NovaLife is not just a hospital — it's a family.",
    result: "Natural IVF success, 2024",
    rating: 5,
  },
  {
    name: "Deepika Mehta",
    location: "Bandra, Mumbai",
    text: "As a single mother by choice, I was nervous about my decision. The team at NovaLife treated me with utmost respect and dignity. My daughter is now 8 months old.",
    result: "Single Embryo Transfer, 2024",
    rating: 5,
  },
];

const treatments = [
  { title: "IVF Treatment", desc: "Advanced in-vitro fertilisation with personalised stimulation protocols and time-lapse embryo monitoring.", icon: "🔬" },
  { title: "IUI", desc: "Intrauterine insemination — a gentle first-step fertility treatment for mild male factor or unexplained infertility.", icon: "💧" },
  { title: "ICSI", desc: "Intracytoplasmic sperm injection — precise fertilisation for severe male infertility cases with high success rates.", icon: "🎯" },
  { title: "Egg Freezing", desc: "Preserve your fertility for the future with vitrification technology — for medical or personal reasons.", icon: "❄️" },
  { title: "Embryo Freezing", desc: "Safely freeze and store your embryos for future cycles with our state-of-the-art cryopreservation lab.", icon: "🧊" },
  { title: "Donor Programs", desc: "Carefully curated egg and sperm donor programs with complete genetic screening and legal counselling.", icon: "🤝" },
  { title: "Male Infertility", desc: "Comprehensive andrological evaluation, TESA, PESA and micro-TESE procedures for complex male factor cases.", icon: "🧬" },
  { title: "PCOS Care", desc: "Specialised fertility protocols for women with PCOS — gentle stimulation, metabolic management and monitoring.", icon: "🌸" },
];

const whyUs = [
  { icon: <Award className="w-7 h-7" />, title: "18+ Years of Excellence", desc: "Dr. Meera Shah's unparalleled experience and international fellowship training sets NovaLife apart." },
  { icon: <Microscope className="w-7 h-7" />, title: "World-Class IVF Lab", desc: "Time-lapse incubators, AI-powered embryo selection, and ISO-certified embryology laboratory." },
  { icon: <Heart className="w-7 h-7" />, title: "Compassionate Care", desc: "Every patient is treated as an individual, not a case number. Emotional support throughout the journey." },
  { icon: <Shield className="w-7 h-7" />, title: "Complete Confidentiality", desc: "Absolute privacy and discretion. Your journey remains between you and your care team." },
];

const processSteps = [
  { num: "01", title: "Consultation", desc: "A warm, detailed session with Dr. Shah to understand your history and goals." },
  { num: "02", title: "Fertility Testing", desc: "Comprehensive hormonal, ultrasound, and semen analysis to map your fertility profile." },
  { num: "03", title: "Stimulation", desc: "Personalised medication protocol to gently stimulate egg development." },
  { num: "04", title: "Egg Retrieval", desc: "Minor procedure under sedation — comfortable, quick, and safe." },
  { num: "05", title: "Fertilisation", desc: "Eggs and sperm are combined in our state-of-the-art embryology lab." },
  { num: "06", title: "Embryo Transfer", desc: "Selected embryo is carefully placed in the uterus — a gentle, painless procedure." },
  { num: "07", title: "Pregnancy Test", desc: "The moment of hope — a blood test 14 days after transfer." },
];

const Index = () => {
  useScrollAnimation();
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const stat1 = useCounter(72, 2000);
  const stat2 = useCounter(18, 1800);
  const stat3 = useCounter(1200, 2200);
  const stat4 = useCounter(4800, 2000);

  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516733968668-dbdce39c4651?w=1600&q=90&fit=crop"
            alt="Couple embracing with hope"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/30 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full py-24">
          <div className="max-w-2xl">
            <p className="font-sans text-white/70 text-sm tracking-[0.25em] uppercase mb-5 animate-fade-up">
              NovaLife Fertility & IVF Center · Mumbai
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white font-light leading-[1.1] mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Begin Your Journey<br />
              <em className="italic">to Parenthood</em>
            </h1>
            <p className="font-sans text-lg text-white/80 leading-relaxed mb-10 max-w-lg animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Advanced IVF & Fertility Treatments with Compassionate Care. Dr. Meera Shah — 18+ years, 72% clinical pregnancy rate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Link
                to="/book-consultation"
                className="inline-flex items-center gap-2 bg-white text-teal px-8 py-4 rounded-full font-semibold font-sans text-base hover:bg-ivory transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                Book Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+912212345678"
                className="inline-flex items-center gap-2 border-2 border-white/60 text-white px-8 py-4 rounded-full font-semibold font-sans text-base hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                📞 Call Now
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              {[
                { val: "72%", label: "Success Rate" },
                { val: "4.8★", label: "Google Rating" },
                { val: "1,200+", label: "Happy Families" },
              ].map((s) => (
                <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/20">
                  <p className="font-serif text-2xl font-semibold text-white">{s.val}</p>
                  <p className="font-sans text-xs text-white/70 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-teal py-14 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center" ref={stat1.ref}>
          {[
            { count: stat1.count, suffix: "%", label: "Clinical Pregnancy Rate", color: "text-white" },
            { count: stat2.count, suffix: "+", label: "Years of Experience", color: "text-white" },
            { count: stat3.count, suffix: "+", label: "Families Created", color: "text-white" },
            { count: Math.round(stat4.count / 1000 * 10) / 10, suffix: "★", label: "Google Rating", color: "text-white" },
          ].map((s, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <p className="font-serif text-5xl md:text-6xl font-light text-white mb-2">
                {i === 3 ? "4.8" : s.count}{s.suffix}
              </p>
              <p className="font-sans text-sm text-white/70 tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MEET THE SPECIALIST */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=85&fit=crop&crop=face"
                alt="Dr. Meera Shah"
                className="w-full rounded-2xl object-cover aspect-[4/5] shadow-card"
              />
              <div className="absolute -bottom-6 -right-6 bg-teal text-white rounded-2xl p-5 shadow-teal">
                <p className="font-serif text-4xl font-semibold">18+</p>
                <p className="font-sans text-sm text-white/80 mt-1">Years of Excellence</p>
              </div>
            </div>
          </div>
          <div className="reveal reveal-delay-2">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-4">Meet Your Specialist</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground font-light leading-tight mb-6">
              Dr. Meera Shah
              <span className="block text-2xl text-muted-foreground font-normal mt-2 font-sans italic">MD (OBG), Fellowship in Reproductive Medicine</span>
            </h2>
            <p className="font-sans text-muted-foreground leading-relaxed mb-6 text-base">
              With over 18 years dedicated to reproductive medicine, Dr. Meera Shah has helped more than 1,200 families experience the joy of parenthood. Her international fellowship training from London's Royal College and pioneering work in minimal stimulation IVF makes her one of India's most trusted fertility specialists.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {["MBBS, AIIMS Delhi", "MD Obstetrics & Gynaecology", "Fellowship — Royal College, London", "ICMR Research Fellow"].map((q) => (
                <span key={q} className="font-sans text-xs bg-teal/10 text-teal px-4 py-2 rounded-full border border-teal/20">
                  {q}
                </span>
              ))}
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-teal font-semibold font-sans hover:gap-3 transition-all"
            >
              Read Dr. Shah's Full Profile <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TREATMENTS */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-4">Comprehensive Care</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground font-light">Treatment Options</h2>
            <p className="font-sans text-muted-foreground mt-4 max-w-xl mx-auto">
              Every fertility journey is unique. We offer a complete range of evidence-based treatments tailored to your needs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatments.map((t, i) => (
              <div
                key={t.title}
                className={`reveal bg-white rounded-2xl p-7 shadow-soft hover:shadow-card transition-all hover:-translate-y-1 cursor-pointer group border border-border`}
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                <span className="text-3xl mb-4 block">{t.icon}</span>
                <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-teal transition-colors">{t.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
                <Link to="/treatments" className="inline-flex items-center gap-1 text-teal text-sm font-medium mt-4 hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-4">Why NovaLife</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground font-light">
              Science. Compassion. Hope.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((w, i) => (
              <div key={w.title} className={`reveal text-center`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="w-16 h-16 rounded-2xl bg-teal/10 flex items-center justify-center mx-auto mb-5 text-teal">
                  {w.icon}
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">{w.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS OVERVIEW */}
      <section className="py-24 px-6 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-4">Your Fertility Journey</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground font-light">The IVF Process</h2>
            <p className="font-sans text-muted-foreground mt-4 max-w-lg mx-auto">
              A structured, compassionate journey from your first consultation to the most awaited news.
            </p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-border" />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
              {processSteps.map((step, i) => (
                <div key={step.num} className={`reveal text-center relative`} style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="w-16 h-16 rounded-full bg-teal flex items-center justify-center mx-auto mb-4 relative z-10 shadow-teal">
                    <span className="font-serif text-lg font-semibold text-white">{step.num}</span>
                  </div>
                  <h4 className="font-serif text-base text-foreground mb-2">{step.title}</h4>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-12 reveal">
            <Link to="/ivf-process" className="inline-flex items-center gap-2 bg-teal text-white px-8 py-3.5 rounded-full font-semibold font-sans hover:bg-teal/90 transition-all shadow-teal hover:-translate-y-0.5">
              Explore Full Process <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-4">Patient Stories</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground font-light">Real Journeys, Real Hope</h2>
          </div>
          <div className="reveal">
            <div className="bg-background rounded-3xl p-10 md:p-14 shadow-card relative">
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[testimonialIdx].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="font-serif text-xl md:text-2xl text-foreground font-light leading-relaxed mb-8 italic">
                "{testimonials[testimonialIdx].text}"
              </blockquote>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="font-sans font-semibold text-foreground">{testimonials[testimonialIdx].name}</p>
                  <p className="font-sans text-sm text-muted-foreground">{testimonials[testimonialIdx].location}</p>
                  <p className="font-sans text-xs text-teal mt-1">{testimonials[testimonialIdx].result}</p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-teal hover:text-teal transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setTestimonialIdx((prev) => (prev + 1) % testimonials.length)}
                    className="w-10 h-10 rounded-full bg-teal flex items-center justify-center text-white hover:bg-teal/90 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === testimonialIdx ? "bg-teal w-6" : "bg-border"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="py-16 px-6 bg-background border-t border-border">
        <div className="max-w-5xl mx-auto text-center reveal">
          <p className="font-sans text-xs tracking-[0.2em] text-muted-foreground uppercase mb-8">Trusted & Accredited By</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {["NABH", "ISO 9001", "ICMR", "FOGSI", "ISAR", "JCI Standards"].map((a) => (
              <div key={a} className="font-sans font-semibold text-foreground/40 text-lg tracking-wider hover:text-teal transition-colors cursor-default">
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-4">Google Reviews</p>
            <div className="flex items-center justify-center gap-3">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-gold text-gold" />
                ))}
              </div>
              <span className="font-serif text-3xl font-semibold">4.8</span>
              <span className="font-sans text-muted-foreground text-sm">based on 1,200+ reviews</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Ananya R.", text: "Absolutely life-changing experience. The team is warm, professional and truly cares about every patient.", time: "2 weeks ago" },
              { name: "Vikram & Neha S.", text: "Dr. Shah explained everything step by step. We never felt anxious. We're now proud parents of a baby boy!", time: "1 month ago" },
              { name: "Rohan K.", text: "State-of-the-art facilities and the most compassionate team I've encountered in healthcare. Highly recommend.", time: "3 weeks ago" },
            ].map((r, i) => (
              <div key={i} className={`reveal bg-background rounded-2xl p-6 shadow-soft border border-border`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center font-semibold text-teal font-sans">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-sm text-foreground">{r.name}</p>
                    <p className="font-sans text-xs text-muted-foreground">{r.time}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-3 h-3 fill-gold text-gold" />)}
                  </div>
                </div>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
