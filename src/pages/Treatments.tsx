import { useState } from "react";
import { Link } from "react-router-dom";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { ChevronDown, ArrowRight } from "lucide-react";

const treatments = [
  {
    id: "ivf",
    title: "In Vitro Fertilisation (IVF)",
    icon: "🔬",
    successRate: "72%",
    what: "IVF is an advanced fertility treatment where eggs are fertilised by sperm outside the body in a laboratory. The resulting embryo is then transferred to the uterus.",
    who: "Recommended for blocked fallopian tubes, severe male infertility, unexplained infertility, failed IUI cycles, PCOS, endometriosis, or age-related fertility decline.",
    steps: ["Ovarian stimulation with personalised hormone protocol", "Monitoring via ultrasound and blood tests", "Egg retrieval under mild sedation", "Fertilisation in the embryology lab", "Embryo culture and selection using AI grading", "Embryo transfer to the uterus", "Luteal phase support and pregnancy test in 14 days"],
    benefits: ["High success rates — up to 72% clinical pregnancy rate at NovaLife", "Ability to genetically test embryos (PGT-A)", "Option to freeze embryos for future cycles", "Addresses multiple infertility causes simultaneously"],
    risks: ["Ovarian Hyperstimulation Syndrome (OHSS) — managed with careful monitoring", "Multiple pregnancy risk (minimised with single embryo transfer)", "Emotional and physical demands of the cycle"],
    recovery: "Egg retrieval recovery takes 24–48 hours. Return to normal activity within 2 days. Full rest advised after embryo transfer for 2–3 days.",
    faqs: [
      { q: "How many IVF cycles will I need?", a: "Most couples achieve success within 1–3 cycles. We optimise each cycle based on your response to maximise cumulative success rates." },
      { q: "Is IVF painful?", a: "Egg retrieval is performed under sedation so you feel no pain. Injections may cause mild discomfort, and our nurses guide you through every step." },
      { q: "What is the cost of IVF at NovaLife?", a: "IVF cycles at NovaLife start from ₹1,50,000 inclusive of monitoring and embryo transfer. Detailed quotes are provided after your initial consultation." },
      { q: "Can IVF be done at 40+?", a: "Yes. While success rates naturally decline with age, our personalised protocols and donor egg options offer excellent outcomes for women over 40." },
    ],
  },
  {
    id: "iui",
    title: "Intrauterine Insemination (IUI)",
    icon: "💧",
    successRate: "15–20%",
    what: "IUI is a fertility treatment where washed, concentrated sperm is placed directly into the uterus around the time of ovulation, increasing the chances of fertilisation.",
    who: "Mild male factor infertility, unexplained infertility, cervical factor, ovulatory dysfunction, or as an initial fertility treatment before IVF.",
    steps: ["Ovarian monitoring to identify the fertile window", "Sperm collection and washing in the lab", "Catheter-based insemination (5-minute procedure)", "Rest for 15–20 minutes", "Progesterone support if prescribed", "Pregnancy test after 14 days"],
    benefits: ["Non-invasive and painless", "More affordable than IVF", "Can be combined with mild ovarian stimulation", "Suitable for same-sex couples using donor sperm"],
    risks: ["Lower success rate per cycle compared to IVF", "Slight risk of multiple pregnancy with stimulated cycles", "Very small risk of infection or cramping"],
    recovery: "No recovery time needed. Most women return to work the same day.",
    faqs: [
      { q: "How many IUI cycles should I try?", a: "We typically recommend 3–4 cycles before considering IVF. If 3 IUI cycles fail, moving to IVF significantly improves success chances." },
      { q: "Is IUI the right first step?", a: "IUI is ideal as a first-line treatment for mild cases. Your initial evaluation will help us recommend the best starting point." },
      { q: "Does IUI guarantee pregnancy?", a: "No treatment can guarantee pregnancy, but IUI improves your monthly chances from approximately 10–15% naturally to 15–20% per cycle." },
      { q: "How long does IUI take?", a: "The actual procedure takes about 5 minutes. The entire process from stimulation to pregnancy test takes about 3–4 weeks." },
    ],
  },
  {
    id: "icsi",
    title: "ICSI — Intracytoplasmic Sperm Injection",
    icon: "🎯",
    successRate: "68–72%",
    what: "ICSI involves injecting a single healthy sperm directly into a mature egg under a microscope. It is performed as part of an IVF cycle for cases of severe male infertility.",
    who: "Severe oligospermia, azospermia (no sperm in semen), high sperm DNA fragmentation, previous fertilisation failure in IVF, obstructive sperm issues.",
    steps: ["Standard IVF stimulation and egg retrieval", "Sperm selection using high-magnification IMSI", "Single sperm injection into each mature egg", "Embryo culture and quality assessment", "Embryo transfer to the uterus"],
    benefits: ["Overcomes severe male infertility", "High fertilisation rates even with very few sperm", "Can be combined with surgical sperm retrieval (TESA/PESA)"],
    risks: ["Same as standard IVF", "Marginally higher chance of chromosomal issues (recommended to combine with PGT-A)"],
    recovery: "Same as standard IVF cycle recovery.",
    faqs: [
      { q: "What is the difference between IVF and ICSI?", a: "In standard IVF, eggs and sperm are placed together to fertilise naturally. In ICSI, one sperm is injected directly into the egg — this is essential when sperm quality is very poor." },
      { q: "Is ICSI more successful than IVF?", a: "ICSI achieves similar or slightly higher fertilisation rates in cases of male infertility. For normal fertility, outcomes are comparable to standard IVF." },
      { q: "Can we use surgically retrieved sperm for ICSI?", a: "Yes. TESA or PESA-retrieved sperm is perfectly suitable for ICSI and is our standard approach for azospermic men." },
      { q: "Does ICSI affect the baby?", a: "Extensive research shows ICSI babies are healthy and develop normally, with outcomes equivalent to natural conception." },
    ],
  },
  {
    id: "egg-freezing",
    title: "Egg Freezing (Oocyte Cryopreservation)",
    icon: "❄️",
    successRate: "85% survival rate post-thaw",
    what: "Egg freezing allows women to preserve their eggs at peak reproductive age using advanced vitrification technology for use in the future.",
    who: "Women delaying motherhood for personal or career reasons, cancer patients before chemotherapy/radiation, women with low ovarian reserve, or those at genetic risk.",
    steps: ["Hormone stimulation for 10–14 days", "Ultrasound monitoring", "Egg retrieval under sedation", "Vitrification (flash-freezing) of mature eggs", "Secure long-term storage at -196°C", "Thaw and fertilise when ready"],
    benefits: ["Preserves fertility at current age", "No compromise on future success rates", "Vitrification survival rates >85%", "Peace of mind for the future"],
    risks: ["Stimulation side effects", "Not all eggs survive the freeze-thaw cycle", "Success depends on age at time of freezing"],
    recovery: "24–48 hours recovery after egg retrieval. Resume normal activities within 2 days.",
    faqs: [
      { q: "What is the ideal age for egg freezing?", a: "The best results are achieved before age 35. However, egg freezing is beneficial up to age 38–40 with appropriate counselling." },
      { q: "How long can eggs be stored?", a: "Eggs can be stored safely for 10+ years. Indian law currently permits storage as per ICMR guidelines." },
      { q: "How many eggs should I freeze?", a: "We recommend freezing 10–20 mature eggs for a good chance of future success. This may require 1–2 stimulation cycles." },
      { q: "Does egg freezing guarantee pregnancy?", a: "Frozen eggs give you a good chance of pregnancy when you're ready, but cannot guarantee it. We provide realistic success estimates based on your profile." },
    ],
  },
];

const TreatmentCard = ({ t }: { t: typeof treatments[0] }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <section id={t.id} className="py-20 px-6 border-b border-border">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-start gap-6 mb-10 reveal">
          <span className="text-5xl">{t.icon}</span>
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground font-light mb-2">{t.title}</h2>
            <span className="inline-flex items-center bg-teal/10 text-teal px-4 py-1.5 rounded-full text-sm font-medium font-sans">
              Success Rate: {t.successRate}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div className="reveal">
            <h3 className="font-serif text-xl text-foreground mb-4">What is it?</h3>
            <p className="font-sans text-muted-foreground leading-relaxed">{t.what}</p>
            <h3 className="font-serif text-xl text-foreground mt-8 mb-4">Who needs it?</h3>
            <p className="font-sans text-muted-foreground leading-relaxed">{t.who}</p>
          </div>
          <div className="reveal reveal-delay-2">
            <h3 className="font-serif text-xl text-foreground mb-4">The Process</h3>
            <ol className="space-y-3">
              {t.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-teal/10 text-teal text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 font-sans">
                    {i + 1}
                  </span>
                  <span className="font-sans text-sm text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {expanded && (
          <div className="grid md:grid-cols-3 gap-6 mb-10 reveal">
            <div className="bg-teal/5 rounded-2xl p-6">
              <h3 className="font-serif text-lg text-foreground mb-4">Benefits</h3>
              <ul className="space-y-2">
                {t.benefits.map((b, i) => <li key={i} className="font-sans text-sm text-muted-foreground flex gap-2"><span className="text-teal mt-1">✓</span>{b}</li>)}
              </ul>
            </div>
            <div className="bg-secondary rounded-2xl p-6">
              <h3 className="font-serif text-lg text-foreground mb-4">Risks & Considerations</h3>
              <ul className="space-y-2">
                {t.risks.map((r, i) => <li key={i} className="font-sans text-sm text-muted-foreground flex gap-2"><span className="text-gold mt-1">!</span>{r}</li>)}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border">
              <h3 className="font-serif text-lg text-foreground mb-4">Recovery</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">{t.recovery}</p>
            </div>
          </div>
        )}

        {expanded && (
          <div className="mb-10 reveal">
            <h3 className="font-serif text-2xl text-foreground mb-6">Frequently Asked Questions</h3>
            <div className="space-y-3">
              {t.faqs.map((faq, i) => (
                <div key={i} className="border border-border rounded-xl overflow-hidden">
                  <button
                    className="w-full flex justify-between items-center p-5 text-left hover:bg-muted/50 transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-sans font-medium text-foreground">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 bg-muted/20">
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-4 reveal">
          <button
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-2 border border-teal text-teal px-6 py-3 rounded-full font-sans font-medium text-sm hover:bg-teal/5 transition-colors"
          >
            {expanded ? "Show Less" : "Read Full Details"} <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
          <Link
            to="/book-consultation"
            className="inline-flex items-center gap-2 bg-teal text-white px-6 py-3 rounded-full font-sans font-semibold text-sm hover:bg-teal/90 transition-all shadow-teal"
          >
            Schedule Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

const Treatments = () => {
  useScrollAnimation();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-background px-6 text-center">
        <div className="max-w-3xl mx-auto reveal">
          <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Evidence-Based Fertility Care</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-6">
            Fertility Treatments
          </h1>
          <p className="font-sans text-muted-foreground text-lg leading-relaxed">
            A comprehensive range of specialised fertility treatments — each personalised to your unique medical profile, goals, and circumstances.
          </p>
        </div>
        {/* Treatment Nav */}
        <div className="flex flex-wrap justify-center gap-3 mt-12 reveal">
          {treatments.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="font-sans text-sm px-5 py-2.5 rounded-full border border-border bg-white hover:border-teal hover:text-teal transition-colors shadow-soft"
            >
              {t.icon} {t.title.split(" ")[0]}
            </a>
          ))}
          {["Embryo Freezing", "Donor Programs", "Male Infertility", "PCOS Care"].map((t) => (
            <span key={t} className="font-sans text-sm px-5 py-2.5 rounded-full border border-border bg-white hover:border-teal hover:text-teal transition-colors shadow-soft cursor-default">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Treatment Sections */}
      {treatments.map((t) => <TreatmentCard key={t.id} t={t} />)}

      {/* Additional Treatments */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="font-serif text-4xl text-foreground font-light">More Specialised Care</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🧊", title: "Embryo Freezing", desc: "Preserve healthy embryos from your IVF cycle for future transfers with our gold-standard cryopreservation technology." },
              { icon: "🤝", title: "Donor Programs", desc: "Curated, screened egg and sperm donor programs with genetic counselling, legal support, and absolute confidentiality." },
              { icon: "🧬", title: "Male Infertility", desc: "Comprehensive semen analysis, TESA, PESA, micro-TESE procedures, and hormonal evaluation by our consultant andrologist." },
              { icon: "🌸", title: "PCOS Fertility Care", desc: "Specialised protocols for women with PCOS — gentle stimulation, insulin resistance management, and close cycle monitoring." },
            ].map((t, i) => (
              <div key={t.title} className={`reveal bg-background rounded-2xl p-8 shadow-soft border border-border`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="text-4xl mb-5 block">{t.icon}</span>
                <h3 className="font-serif text-xl text-foreground mb-3">{t.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-5">{t.desc}</p>
                <Link to="/book-consultation" className="text-teal text-sm font-medium font-sans hover:underline flex items-center gap-1">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Treatments;
