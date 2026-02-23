import { useState } from "react";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const faqCategories = [
  {
    category: "About IVF",
    faqs: [
      { q: "Is IVF painful?", a: "IVF is designed to be as comfortable as possible. The hormone injections cause mild stinging. Egg retrieval is performed under IV sedation so you feel no pain during the procedure. Some cramping and bloating may occur during stimulation, but most patients manage well with simple analgesics." },
      { q: "What is the IVF success rate at NovaLife?", a: "Our clinical pregnancy rate is 72% per fresh embryo transfer cycle — significantly above the national average of 40–50%. Success depends on factors like age, diagnosis, and number of eggs retrieved. We provide individual success estimates after your initial evaluation." },
      { q: "How many IVF cycles will I need?", a: "Many couples succeed in their first cycle. We recommend committing to 2–3 cycles for cumulative success rates above 90% in appropriate candidates. Our freeze-all strategies mean additional embryos from your first stimulation can be used in subsequent transfers without repeating egg retrieval." },
      { q: "How long does the IVF process take?", a: "One complete IVF cycle (from period start to pregnancy test) takes approximately 4–6 weeks. Including the preparatory evaluation and consultation phase, you can expect a 6–8 week timeline from your first visit to knowing your result." },
      { q: "Is IVF safe?", a: "IVF is one of the most studied and safe medical procedures. The main risks are Ovarian Hyperstimulation Syndrome (OHSS) — which we minimise through careful monitoring and freeze-all strategies — and a slightly elevated risk of multiple pregnancy (managed by single embryo transfer at NovaLife)." },
    ],
  },
  {
    category: "Eligibility & Age",
    faqs: [
      { q: "Can older women undergo IVF?", a: "Yes. While success rates naturally decline after 35 and more significantly after 40, IVF remains an excellent option. For women over 42, donor egg IVF achieves success rates comparable to younger women. Dr. Shah will provide an honest assessment of your individual prognosis after reviewing your ovarian reserve." },
      { q: "Who is a good candidate for IVF?", a: "IVF is recommended for couples with blocked fallopian tubes, severe male infertility, failed IUI cycles, unexplained infertility after 12+ months, PCOS unresponsive to other treatments, endometriosis, genetic conditions requiring PGT, or any situation requiring embryo selection." },
    ],
  },
  {
    category: "Cost & Financing",
    faqs: [
      { q: "What is the cost of IVF at NovaLife?", a: "A standard IVF cycle at NovaLife starts from ₹1,50,000 inclusive of ultrasound monitoring, egg retrieval, embryology, and embryo transfer. Medications are typically ₹30,000–70,000 additional depending on your protocol. Detailed, transparent cost sheets are provided after your initial consultation." },
      { q: "Do you provide EMI options?", a: "Yes. We partner with leading healthcare finance companies including Bajaj Finserv and HDFC Credila to offer 0% interest EMI options for up to 12 months. Our patient care coordinators help set up financing before your cycle begins." },
      { q: "Are there any hidden costs?", a: "Absolutely not. We provide a comprehensive cost breakdown before you begin any treatment. If any additional tests or procedures are required during your cycle, you will be informed and consent obtained before they are performed. Transparency is a core value at NovaLife." },
    ],
  },
  {
    category: "Privacy & Process",
    faqs: [
      { q: "Is treatment at NovaLife confidential?", a: "Complete confidentiality is guaranteed. Your patient records are encrypted and accessible only to your designated care team. We never share information with third parties. Our clinic is designed with private entrances and waiting areas to protect patient privacy." },
      { q: "Are there side effects of IVF medications?", a: "Common side effects include bloating, mild cramping, breast tenderness, and mood changes during stimulation — similar to PMS symptoms. These are temporary and managed with supportive care. Severe OHSS is rare at NovaLife due to careful monitoring and personalised protocols." },
      { q: "How do I know if I need IVF or IUI?", a: "Your initial fertility evaluation — including hormonal tests, ultrasound, and semen analysis — guides this decision. As a general guideline: IUI is appropriate for mild cases, while IVF is recommended for more complex diagnoses. Dr. Shah will make a clear, reasoned recommendation based on your specific results." },
    ],
  },
];

const FAQ = () => {
  useScrollAnimation();
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-background px-6 text-center">
        <div className="max-w-3xl mx-auto reveal">
          <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Answers to Your Questions</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-6">
            Frequently Asked Questions
          </h1>
          <p className="font-sans text-muted-foreground text-lg leading-relaxed">
            We believe an informed patient is an empowered patient. Here are honest, detailed answers to the questions we hear most often.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 pb-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          {faqCategories.map((cat, catIdx) => (
            <div key={catIdx} className="reveal" style={{ transitionDelay: `${catIdx * 0.1}s` }}>
              <h2 className="font-serif text-2xl text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-0.5 bg-teal inline-block" />
                {cat.category}
              </h2>
              <div className="space-y-3">
                {cat.faqs.map((faq, faqIdx) => {
                  const key = `${catIdx}-${faqIdx}`;
                  const isOpen = openItems[key];
                  return (
                    <div key={faqIdx} className="border border-border rounded-2xl overflow-hidden">
                      <button
                        className="w-full flex justify-between items-start gap-4 p-6 text-left hover:bg-muted/30 transition-colors"
                        onClick={() => toggleItem(key)}
                      >
                        <span className="font-sans font-medium text-foreground text-base leading-snug">{faq.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-muted-foreground shrink-0 mt-0.5 transition-transform duration-300 ${isOpen ? "rotate-180 text-teal" : ""}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6">
                          <p className="font-sans text-muted-foreground leading-relaxed text-sm">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-20 bg-teal px-6 text-center">
        <div className="max-w-2xl mx-auto reveal">
          <h2 className="font-serif text-4xl text-white font-light mb-4">Still Have Questions?</h2>
          <p className="font-sans text-white/80 mb-8">
            Every fertility journey is unique. Speak directly with Dr. Meera Shah for answers specific to your situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/book-consultation"
              className="bg-white text-teal px-8 py-3.5 rounded-full font-semibold font-sans hover:bg-ivory transition-all shadow-xl"
            >
              Book a Consultation
            </Link>
            <a
              href="tel:+912212345678"
              className="border-2 border-white text-white px-8 py-3.5 rounded-full font-semibold font-sans hover:bg-white/10 transition-all"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
