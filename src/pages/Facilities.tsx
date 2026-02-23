import useScrollAnimation from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const facilities = [
  {
    title: "Advanced IVF Laboratory",
    desc: "Our state-of-the-art IVF laboratory is maintained at hospital-grade standards with ISO 15190 certification. A clean-room environment with HEPA-filtered air, stable temperature and humidity controls ensures the ideal conditions for embryo culture.",
    features: ["ISO-certified clean-room environment", "Triple-redundant power backup", "Continuous air quality monitoring", "Volatile Organic Compound (VOC) free materials"],
    img: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=85&fit=crop",
  },
  {
    title: "Embryology Suite",
    desc: "The heart of NovaLife. Our embryology suite houses Hitachi time-lapse incubators — allowing continuous monitoring without disturbing embryo culture conditions. AI-powered embryo grading software provides objective, reproducible assessment for embryo selection.",
    features: ["Hitachi time-lapse incubators with EmbryoScope+", "AI embryo grading with KIDScore algorithm", "ICSI workstation with Narishige micromanipulators", "Pre-equilibrated media and culture dishes"],
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=85&fit=crop",
  },
  {
    title: "Cryopreservation & Storage",
    desc: "Our vitrification unit uses the gold-standard Cryotech® technique for egg and embryo freezing, achieving >90% post-thaw survival rates. Stored in liquid nitrogen Dewars with 24-hour electronic monitoring and alarm systems.",
    features: ["Cryotech® vitrification system", ">90% post-thaw survival rate", "LN2 Dewars with 24/7 electronic monitoring", "Temperature alarm with redundant backup storage"],
    img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=85&fit=crop",
  },
  {
    title: "Operation Theatre",
    desc: "Our dedicated OT is equipped with Siemens ultrasound systems for egg retrieval and embryo transfer procedures. Laminar airflow, Class 100 standards, with full anaesthesia monitoring for patient safety and comfort.",
    features: ["Siemens ACUSON egg retrieval ultrasound", "Class 100 laminar airflow", "Full anaesthesia monitoring", "Adjacent embryology pass-through window"],
    img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=85&fit=crop",
  },
  {
    title: "Consultation Rooms",
    desc: "Designed to feel warm and private, our consultation rooms are equipped with high-resolution ultrasound systems for diagnostic scanning. You will never feel rushed — each appointment is allocated generous time for your questions.",
    features: ["Samsung RS85 Prestige ultrasound system", "Private, soundproofed rooms", "Digital patient records with encryption", "Counselling-friendly layout"],
    img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=85&fit=crop",
  },
];

const technology = [
  { icon: "🔬", name: "EmbryoScope+ Time-Lapse", desc: "Continuous video monitoring of embryos without disturbing culture conditions." },
  { icon: "🤖", name: "AI Embryo Grading", desc: "KIDScore algorithm provides objective embryo selection beyond human visual assessment." },
  { icon: "🧬", name: "PGT-A / PGT-M", desc: "Pre-implantation genetic testing to select chromosomally normal embryos." },
  { icon: "🎯", name: "IMSI / PICSI", desc: "Advanced sperm selection techniques for optimal fertilisation outcomes." },
  { icon: "❄️", name: "Cryotech® Vitrification", desc: "Gold-standard flash-freezing with >90% post-thaw survival rates." },
  { icon: "📡", name: "ERA (Endometrial Receptivity)", desc: "Personalised embryo transfer timing through genetic analysis of endometrial receptivity." },
];

const Facilities = () => {
  useScrollAnimation();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-background px-6">
        <div className="max-w-4xl mx-auto text-center reveal">
          <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Our Infrastructure</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-6">
            Facilities & Lab
          </h1>
          <p className="font-sans text-muted-foreground text-lg leading-relaxed">
            World-class infrastructure designed to optimise every stage of your fertility treatment — from stimulation to embryo transfer.
          </p>
        </div>
        {/* Accreditations */}
        <div className="max-w-4xl mx-auto mt-14 flex flex-wrap justify-center gap-4 reveal">
          {["NABH Accredited", "ISO 15190 Certified", "ICMR Registered", "JCI Standards", "Class 100 IVF Lab"].map((badge) => (
            <span key={badge} className="font-sans text-xs font-semibold text-teal border border-teal/30 bg-teal/5 px-5 py-2.5 rounded-full">
              ✓ {badge}
            </span>
          ))}
        </div>
      </section>

      {/* Facility Sections */}
      {facilities.map((facility, i) => (
        <section key={i} className={`py-20 px-6 ${i % 2 === 0 ? "bg-white" : "bg-background"}`}>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className={`reveal ${i % 2 !== 0 ? "lg:order-2" : ""}`}>
              <img
                src={facility.img}
                alt={facility.title}
                className="w-full rounded-2xl shadow-card object-cover aspect-[4/3]"
              />
            </div>
            <div className={`reveal reveal-delay-2 ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
              <p className="font-sans text-xs text-teal font-semibold uppercase tracking-wider mb-3">
                {String(i + 1).padStart(2, "0")} / {String(facilities.length).padStart(2, "0")}
              </p>
              <h2 className="font-serif text-3xl text-foreground font-light mb-5">{facility.title}</h2>
              <p className="font-sans text-muted-foreground leading-relaxed mb-8">{facility.desc}</p>
              <ul className="space-y-3">
                {facility.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-teal/15 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-teal block" />
                    </span>
                    <span className="font-sans text-sm text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* Technology Stack */}
      <section className="py-24 bg-foreground px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal-light uppercase mb-5">Advanced Technology</p>
            <h2 className="font-serif text-4xl text-white font-light">
              Technology That Gives You the Best Chance
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technology.map((tech, i) => (
              <div key={i} className={`reveal bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 transition-colors`} style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className="text-4xl mb-5 block">{tech.icon}</span>
                <h3 className="font-sans font-semibold text-white mb-2">{tech.name}</h3>
                <p className="font-sans text-sm text-white/60 leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background px-6 text-center">
        <div className="max-w-2xl mx-auto reveal">
          <h2 className="font-serif text-4xl text-foreground font-light mb-4">
            Want to See Our Facilities?
          </h2>
          <p className="font-sans text-muted-foreground mb-8">
            Schedule a facility tour as part of your first consultation — see the lab, meet the team, and feel at home.
          </p>
          <Link to="/book-consultation" className="inline-flex items-center gap-2 bg-teal text-white px-8 py-4 rounded-full font-semibold font-sans hover:bg-teal/90 transition-all shadow-teal">
            Book a Consultation + Tour <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Facilities;
