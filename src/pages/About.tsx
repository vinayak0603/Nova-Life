import useScrollAnimation from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Award, Globe } from "lucide-react";

const About = () => {
  useScrollAnimation();

  const timeline = [
    { year: "2000", title: "MBBS — AIIMS New Delhi", desc: "Graduated with distinction from India's premier medical institution." },
    { year: "2003", title: "MD Obstetrics & Gynaecology", desc: "Post-graduate specialisation with focus on reproductive endocrinology." },
    { year: "2006", title: "Fellowship — Royal College of Obstetricians, London", desc: "International fellowship in Assisted Reproductive Technology & IVF." },
    { year: "2007", title: "Founded NovaLife IVF Center", desc: "Established NovaLife with a vision of compassionate, accessible fertility care." },
    { year: "2015", title: "ICMR Research Fellow", desc: "Contributed to national research on minimal stimulation IVF protocols." },
    { year: "2024", title: "1,200+ Families", desc: "A milestone of love — over 1,200 babies born through NovaLife's care." },
  ];

  const awards = [
    "Best IVF Specialist — Times Health Icons 2023",
    "Excellence in Reproductive Medicine — FOGSI 2022",
    "Top Fertility Doctor — India Today Medical Excellence 2021",
    "Research Award — Indian Fertility Society 2019",
    "Patient's Choice Award — Practo 2020, 2022, 2024",
  ];

  const publications = [
    "Minimal Stimulation IVF in Poor Responders — JOGI, 2018",
    "Time-Lapse Embryo Monitoring: Outcomes in Indian Population — Fertility & Sterility, 2020",
    "PCOS and IVF: Tailored Protocols for Better Results — JARG, 2022",
    "Cumulative Success Rates in Freeze-All Strategies — Human Reproduction, 2023",
  ];

  const team = [
    {
      name: "Dr. Riya Patel",
      role: "Senior Embryologist",
      desc: "MSc in Clinical Embryology, Cambridge. 10+ years in embryo culture and cryopreservation.",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&fit=crop&crop=face",
    },
    {
      name: "Dr. Anil Khanna",
      role: "Consultant Andrologist",
      desc: "Specialises in male infertility evaluation, TESA, PESA, and micro-TESE procedures.",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&fit=crop&crop=face",
    },
    {
      name: "Prerna Singh",
      role: "Fertility Counsellor",
      desc: "MSc Clinical Psychology. Guides patients through the emotional aspects of their fertility journey.",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80&fit=crop&crop=face",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-20 items-center">
          <div className="reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Our Specialist</p>
            <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-6">
              Dr. Meera Shah
              <span className="block text-2xl text-muted-foreground font-normal font-sans italic mt-3">
                MD (OBG), FRCOG, Fellowship in Reproductive Medicine
              </span>
            </h1>
            <p className="font-sans text-muted-foreground leading-relaxed text-base mb-6">
              Growing up in a family of physicians in Ahmedabad, Dr. Meera Shah was drawn to medicine from childhood. But it was witnessing a close family friend struggle with infertility that ignited her passion for reproductive medicine.
            </p>
            <p className="font-sans text-muted-foreground leading-relaxed text-base mb-8">
              "Every couple who walks through our doors carries a dream. My purpose is to honour that dream with every tool, every protocol, and every ounce of compassion I have." — Dr. Meera Shah
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "18+", label: "Years Experience" },
                { val: "72%", label: "Success Rate" },
                { val: "1,200+", label: "Babies Born" },
                { val: "4.8★", label: "Patient Rating" },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-2xl p-5 shadow-soft border border-border text-center">
                  <p className="font-serif text-3xl text-teal font-semibold">{s.val}</p>
                  <p className="font-sans text-xs text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal reveal-delay-2 relative">
            <img
              src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700&q=90&fit=crop&crop=face"
              alt="Dr. Meera Shah — Fertility Specialist"
              className="w-full rounded-3xl object-cover shadow-card"
            />
            <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-card max-w-[220px]">
              <p className="font-sans text-xs text-muted-foreground mb-1 uppercase tracking-wider">Philosophy</p>
              <p className="font-serif text-base text-foreground italic leading-snug">
                "Science lights the way. Compassion walks the path."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-4">Education & Career</p>
            <h2 className="font-serif text-4xl text-foreground font-light">A Journey of Excellence</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={i} className={`reveal pl-20 relative`} style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="absolute left-0 w-16 h-16 rounded-full bg-teal/10 border-2 border-teal flex items-center justify-center">
                    <span className="font-sans text-xs font-bold text-teal">{item.year}</span>
                  </div>
                  <div className="bg-background rounded-2xl p-6 shadow-soft border border-border">
                    <h3 className="font-serif text-xl text-foreground mb-2">{item.title}</h3>
                    <p className="font-sans text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Publications */}
      <section className="py-24 bg-background px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div className="reveal">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-6 h-6 text-teal" />
              <h2 className="font-serif text-3xl text-foreground font-light">Awards & Certifications</h2>
            </div>
            <ul className="space-y-4">
              {awards.map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-teal mt-2 shrink-0" />
                  <span className="font-sans text-base text-foreground/80">{a}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal reveal-delay-2">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-6 h-6 text-teal" />
              <h2 className="font-serif text-3xl text-foreground font-light">Research & Publications</h2>
            </div>
            <ul className="space-y-4">
              {publications.map((p, i) => (
                <li key={i} className="bg-white rounded-xl p-5 shadow-soft border border-border">
                  <p className="font-sans text-sm text-foreground/80 leading-relaxed">{p}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-4">Our Team</p>
            <h2 className="font-serif text-4xl text-foreground font-light">The Experts Behind Your Journey</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div key={i} className={`reveal bg-background rounded-2xl overflow-hidden shadow-soft border border-border`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <img src={member.img} alt={member.name} className="w-full h-64 object-cover object-top" />
                <div className="p-7">
                  <h3 className="font-serif text-xl text-foreground mb-1">{member.name}</h3>
                  <p className="font-sans text-sm text-teal font-medium mb-3">{member.role}</p>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">{member.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-teal px-6">
        <div className="max-w-4xl mx-auto text-center reveal">
          <Globe className="w-10 h-10 text-white/50 mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl text-white font-light leading-relaxed mb-6">
            "At NovaLife, we believe every family deserves a chance. Our work is where science meets soul."
          </h2>
          <p className="font-sans text-white/70 text-lg mb-10">— Dr. Meera Shah, Founder & Medical Director</p>
          <Link
            to="/book-consultation"
            className="inline-flex items-center gap-2 bg-white text-teal px-8 py-4 rounded-full font-semibold font-sans hover:bg-ivory transition-all shadow-xl"
          >
            Begin Your Journey <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
