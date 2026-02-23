import { useState } from "react";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";
import { Star, Play, ArrowRight } from "lucide-react";

const stories = [
  {
    names: "Priya & Arjun Sharma",
    location: "Andheri, Mumbai",
    journey: "4 years trying naturally, 2 failed IUI cycles, then IVF at NovaLife",
    outcome: "Beautiful twin daughters — Anika & Ria",
    year: "2023",
    quote: "After 4 years and two heartbreaks, we had almost given up. Dr. Shah sat with us for two hours in our first meeting and gave us something no one had before — hope with a plan. Today we have two perfect little girls.",
    rating: 5,
    treatment: "IVF",
  },
  {
    names: "Sunita & Rahul Kapoor",
    location: "Pune",
    journey: "Unexplained infertility, 3 years of struggle, first IVF cycle at NovaLife",
    outcome: "Baby boy — Arjun, born 2024",
    year: "2024",
    quote: "The entire team at NovaLife treats you like family, not a patient. Dr. Shah remembered even the smallest details of our case. When our son arrived, Dr. Shah was the first call we made.",
    rating: 5,
    treatment: "Natural IVF",
  },
  {
    names: "Deepika Mehta",
    location: "Bandra, Mumbai",
    journey: "Single mother by choice, 38 years old, used donor sperm",
    outcome: "Baby girl — Mia, born 2024",
    year: "2024",
    quote: "I was nervous about being judged. Instead, I was celebrated. The NovaLife team respected every aspect of my decision and supported me through every step. My daughter is my miracle.",
    rating: 5,
    treatment: "IVF with Donor Sperm",
  },
  {
    names: "Rekha & Vishal Nair",
    location: "Thane, Mumbai",
    journey: "PCOS and severe male infertility, ICSI treatment",
    outcome: "Baby boy — Dev, born 2023",
    year: "2023",
    quote: "Our case was complex — PCOS on my side and severe sperm issues for Vishal. Dr. Shah and Dr. Khanna designed a protocol specifically for us. Dev is our greatest achievement.",
    rating: 5,
    treatment: "ICSI",
  },
  {
    names: "Nandita & Sameer Joshi",
    location: "Dadar, Mumbai",
    journey: "Recurrent pregnancy loss, 3 miscarriages, PGT-A IVF",
    outcome: "Daughter — Kavya, born 2024",
    year: "2024",
    quote: "After three devastating losses, NovaLife's genetic testing approach gave us a genetically normal embryo and our first successful pregnancy. Kavya is our rainbow baby.",
    rating: 5,
    treatment: "IVF with PGT-A",
  },
  {
    names: "Meghna & Karan Malhotra",
    location: "Worli, Mumbai",
    journey: "Low ovarian reserve (AMH 0.4), frozen egg cycle",
    outcome: "Baby girl — Zara, born 2024",
    year: "2024",
    quote: "My AMH was frighteningly low. Dr. Shah was honest but optimistic. She crafted a minimal stimulation protocol and we got our precious Zara. The honesty and expertise gave us faith.",
    rating: 5,
    treatment: "Mini IVF",
  },
];

const videoTestimonials = [
  {
    thumbnail: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=600&q=80&fit=crop",
    name: "Priya & Arjun",
    duration: "3:42",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80&fit=crop",
    name: "Rekha & Vishal",
    duration: "4:15",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=600&q=80&fit=crop",
    name: "Nandita & Sameer",
    duration: "5:00",
  },
];

const SuccessStories = () => {
  useScrollAnimation();
  const [selected, setSelected] = useState(0);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-background px-6 text-center">
        <div className="max-w-3xl mx-auto reveal">
          <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Real Families, Real Hope</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-6">
            Success Stories
          </h1>
          <p className="font-sans text-muted-foreground text-lg leading-relaxed">
            Every number in our statistics represents a family, a dream realised, a life transformed. These are their stories.
          </p>
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 reveal">
          {[
            { val: "72%", label: "Clinical Pregnancy Rate" },
            { val: "1,200+", label: "Babies Born" },
            { val: "4.8★", label: "Patient Satisfaction" },
            { val: "97%", label: "Would Recommend Us" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-6 shadow-soft border border-border text-center">
              <p className="font-serif text-4xl text-teal font-semibold mb-1">{s.val}</p>
              <p className="font-sans text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Story */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <h2 className="font-serif text-4xl text-foreground font-light">Patient Stories</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Story List */}
            <div className="space-y-3 reveal">
              {stories.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(i)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    selected === i
                      ? "border-teal bg-teal/5 shadow-soft"
                      : "border-border bg-background hover:border-teal/30"
                  }`}
                >
                  <p className="font-sans font-semibold text-sm text-foreground">{s.names}</p>
                  <p className="font-sans text-xs text-muted-foreground mt-0.5">{s.location} · {s.treatment}</p>
                </button>
              ))}
            </div>

            {/* Story Detail */}
            <div className="lg:col-span-2 reveal reveal-delay-2">
              <div className="bg-background rounded-3xl p-10 shadow-card h-full border border-border">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: stories[selected].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="font-serif text-xl md:text-2xl text-foreground font-light italic leading-relaxed mb-8">
                  "{stories[selected].quote}"
                </blockquote>
                <div className="border-t border-border pt-6 grid sm:grid-cols-3 gap-4">
                  <div>
                    <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide mb-1">Family</p>
                    <p className="font-sans font-semibold text-sm text-foreground">{stories[selected].names}</p>
                    <p className="font-sans text-xs text-muted-foreground">{stories[selected].location}</p>
                  </div>
                  <div>
                    <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide mb-1">Journey</p>
                    <p className="font-sans text-xs text-foreground/80">{stories[selected].journey}</p>
                  </div>
                  <div>
                    <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide mb-1">Outcome</p>
                    <p className="font-sans text-sm text-teal font-semibold">{stories[selected].outcome}</p>
                    <p className="font-sans text-xs text-muted-foreground">{stories[selected].year}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-24 bg-background px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <h2 className="font-serif text-4xl text-foreground font-light">Video Testimonials</h2>
            <p className="font-sans text-muted-foreground mt-4">Hear directly from the families whose lives we've been privileged to transform.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {videoTestimonials.map((v, i) => (
              <div key={i} className={`reveal group relative rounded-2xl overflow-hidden shadow-card cursor-pointer`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <img src={v.thumbnail} alt={v.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/30 transition-colors flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-xl">
                    <Play className="w-6 h-6 text-teal ml-1" />
                  </div>
                  <p className="font-sans font-semibold text-white">{v.name}'s Story</p>
                  <p className="font-sans text-sm text-white/70">{v.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <div className="flex items-center justify-center gap-3 mb-4">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-7 h-7 fill-gold text-gold" />)}
            </div>
            <h2 className="font-serif text-4xl text-foreground font-light">4.8 on Google — 1,200+ Reviews</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Ananya R.", text: "Absolutely life-changing. The team is warm, the clinic is immaculate, and Dr. Shah is extraordinary.", time: "2 weeks ago" },
              { name: "Vikram S.", text: "Dr. Shah explained everything so clearly. We never felt anxious. Best medical experience of our lives.", time: "1 month ago" },
              { name: "Rohan K.", text: "World-class facilities and the most compassionate team in healthcare. NovaLife is truly special.", time: "3 weeks ago" },
              { name: "Lakshmi P.", text: "After three failed IVF cycles elsewhere, NovaLife succeeded in the first attempt. Forever grateful.", time: "2 months ago" },
              { name: "Neha & Jay M.", text: "The embryology team is exceptional. We were given updates every single day. Transparency at its best.", time: "1 month ago" },
              { name: "Supriya D.", text: "The fertility counsellor, Prerna, was a pillar of support. NovaLife cares about your mental health too.", time: "3 months ago" },
            ].map((r, i) => (
              <div key={i} className={`reveal bg-background rounded-2xl p-6 shadow-soft border border-border`} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center font-semibold text-teal font-sans text-sm">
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

      {/* CTA */}
      <section className="py-20 bg-teal px-6 text-center">
        <div className="max-w-2xl mx-auto reveal">
          <h2 className="font-serif text-4xl text-white font-light mb-6">Your Story Starts Here</h2>
          <p className="font-sans text-white/80 mb-8">Every family in these stories took one brave first step — booking a consultation.</p>
          <Link to="/book-consultation" className="inline-flex items-center gap-2 bg-white text-teal px-8 py-4 rounded-full font-semibold font-sans hover:bg-ivory transition-all shadow-xl">
            Book Your Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
