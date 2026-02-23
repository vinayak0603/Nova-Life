import { useState } from "react";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { Lock, CheckCircle, Calendar, Phone } from "lucide-react";

const BookConsultation = () => {
  useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", age: "", date: "", treatment: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const treatments = [
    "IVF Treatment", "IUI", "ICSI", "Egg Freezing", "Embryo Freezing",
    "Donor Programs", "Male Infertility", "PCOS Fertility Care", "Second Opinion", "General Consultation",
  ];

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen bg-background flex items-center justify-center px-6">
        <div className="max-w-lg w-full text-center bg-white rounded-3xl p-12 shadow-card border border-border">
          <div className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-teal" />
          </div>
          <h2 className="font-serif text-3xl text-foreground mb-4">Consultation Requested!</h2>
          <p className="font-sans text-muted-foreground leading-relaxed mb-3">
            Thank you, <strong>{form.name}</strong>. We've received your request and our team will call you within 24 hours to confirm your appointment.
          </p>
          <p className="font-sans text-sm text-muted-foreground mb-8">
            You will also receive a confirmation on <strong>{form.email}</strong>.
          </p>
          <div className="bg-teal/5 rounded-2xl p-5 mb-8 text-left">
            <p className="font-sans text-xs text-teal font-semibold uppercase tracking-wider mb-3">Your Booking Summary</p>
            <div className="space-y-1.5">
              <p className="font-sans text-sm text-foreground"><span className="text-muted-foreground">Treatment:</span> {form.treatment || "General Consultation"}</p>
              <p className="font-sans text-sm text-foreground"><span className="text-muted-foreground">Preferred Date:</span> {form.date || "To be confirmed"}</p>
              <p className="font-sans text-sm text-foreground"><span className="text-muted-foreground">Phone:</span> {form.phone}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <a
              href="https://wa.me/912212345678"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium font-sans text-white transition-colors"
              style={{ backgroundColor: "#25D366" }}
            >
              WhatsApp Us
            </a>
            <a
              href="tel:+912212345678"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium font-sans bg-teal text-white hover:bg-teal/90 transition-colors"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="min-h-screen bg-background py-16 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Info */}
          <div className="reveal">
            <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Begin Your Journey</p>
            <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-6">
              Book a<br />
              <em className="italic text-teal">Free Consultation</em>
            </h1>
            <p className="font-sans text-muted-foreground leading-relaxed text-base mb-10">
              Your first step towards parenthood begins here. Schedule a private, confidential consultation with Dr. Meera Shah. No judgment, no pressure — just expert, compassionate guidance.
            </p>

            {/* Why consult */}
            <div className="space-y-5 mb-10">
              {[
                { icon: "🎯", title: "Personalised Assessment", desc: "Dr. Shah reviews your full history and creates a treatment roadmap tailored to you." },
                { icon: "🔬", title: "Evidence-Based Guidance", desc: "Get clarity on your diagnosis and treatment options backed by the latest research." },
                { icon: "💛", title: "Emotional Support", desc: "Our fertility counsellor is available from day one — because this journey is emotional." },
                { icon: "🛡️", title: "No Obligation", desc: "This consultation helps you understand your options. No pressure to proceed." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="font-sans font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                    <p className="font-sans text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Options */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/912212345678?text=Hi%20NovaLife!%20I%27d%20like%20to%20book%20a%20consultation."
                className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold font-sans text-white transition-all hover:scale-105 shadow-lg"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Consultation
              </a>
              <a
                href="tel:+912212345678"
                className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold font-sans bg-teal text-white hover:bg-teal/90 transition-all shadow-teal"
              >
                <Phone className="w-4 h-4" /> Call +91 22 1234 5678
              </a>
            </div>

            {/* Confidentiality */}
            <div className="mt-8 flex items-start gap-3 bg-white rounded-xl p-5 border border-border shadow-soft">
              <Lock className="w-5 h-5 text-teal shrink-0 mt-0.5" />
              <div>
                <p className="font-sans font-semibold text-sm text-foreground mb-1">Complete Confidentiality Guaranteed</p>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                  Your personal information and medical details are protected with strict confidentiality. We never share patient information with third parties.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal reveal-delay-2">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-card border border-border">
              <h2 className="font-serif text-2xl text-foreground mb-2">Request an Appointment</h2>
              <p className="font-sans text-sm text-muted-foreground mb-8">We'll confirm within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-input rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-background"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-input rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-background"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-input rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-background"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      placeholder="Your age"
                      min={18}
                      max={60}
                      value={form.age}
                      onChange={(e) => setForm({ ...form, age: e.target.value })}
                      className="w-full border border-input rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-background"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full border border-input rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-background"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">
                      Treatment of Interest
                    </label>
                    <select
                      value={form.treatment}
                      onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                      className="w-full border border-input rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-background"
                    >
                      <option value="">Select treatment...</option>
                      {treatments.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">
                    Your Concern or Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us briefly about your situation or what you'd like to discuss..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-input rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors resize-none bg-background"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-teal text-white py-4 rounded-xl font-semibold font-sans text-base hover:bg-teal/90 transition-all shadow-teal hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Request Consultation
                </button>

                <p className="font-sans text-xs text-muted-foreground text-center">
                  By submitting, you agree to our Privacy Policy. Your data is encrypted and never shared.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookConsultation;
