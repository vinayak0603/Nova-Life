import { useState } from "react";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { MapPin, Phone, Mail, Clock, Car, CheckCircle } from "lucide-react";

const Contact = () => {
  useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-background px-6 text-center">
        <div className="max-w-2xl mx-auto reveal">
          <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Reach Out to Us</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-4">
            Contact Us
          </h1>
          <p className="font-sans text-muted-foreground text-lg">We're here for you — call, email, or visit us.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 pb-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div className="reveal space-y-8">
            {/* Address */}
            <div className="bg-background rounded-2xl p-7 border border-border shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground mb-2">Our Location</h3>
                  <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                    NovaLife Fertility & IVF Center<br />
                    4th Floor, Sunrise Medical Tower<br />
                    Plot 14, Hill Road, Bandra West<br />
                    Mumbai — 400050, Maharashtra
                  </p>
                  <p className="font-sans text-xs text-teal mt-2 font-medium">
                    📍 Landmark: Opposite Bandra Linking Road, Near Café Coffee Day
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-background rounded-2xl p-7 border border-border shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground mb-3">Phone Numbers</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide">Main Clinic</p>
                      <a href="tel:+912212345678" className="font-sans font-medium text-foreground hover:text-teal transition-colors">
                        +91 22 1234 5678
                      </a>
                    </div>
                    <div>
                      <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide">Mobile / WhatsApp</p>
                      <a href="tel:+919876543210" className="font-sans font-medium text-foreground hover:text-teal transition-colors">
                        +91 98765 43210
                      </a>
                    </div>
                    <div>
                      <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide">Emergency Helpline</p>
                      <a href="tel:+919999999999" className="font-sans font-medium text-red-500 hover:text-red-600 transition-colors">
                        +91 99999 99999 (24/7)
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-background rounded-2xl p-7 border border-border shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground mb-3">Email</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide">General Enquiries</p>
                      <a href="mailto:care@novalife.in" className="font-sans text-foreground hover:text-teal transition-colors text-sm">care@novalife.in</a>
                    </div>
                    <div>
                      <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide">Appointments</p>
                      <a href="mailto:appointments@novalife.in" className="font-sans text-foreground hover:text-teal transition-colors text-sm">appointments@novalife.in</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timings */}
            <div className="bg-background rounded-2xl p-7 border border-border shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground mb-3">Clinic Timings</h3>
                  <table className="font-sans text-sm w-full">
                    <tbody>
                      {[
                        { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
                        { day: "Saturday", time: "9:00 AM – 5:00 PM" },
                        { day: "Sunday", time: "10:00 AM – 2:00 PM" },
                        { day: "Public Holidays", time: "10:00 AM – 1:00 PM" },
                      ].map((t) => (
                        <tr key={t.day} className="border-b border-border last:border-0">
                          <td className="text-muted-foreground py-2 pr-4">{t.day}</td>
                          <td className="text-foreground font-medium py-2">{t.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Parking */}
            <div className="bg-background rounded-2xl p-7 border border-border shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center shrink-0">
                  <Car className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground mb-2">Parking & Access</h3>
                  <ul className="space-y-1.5">
                    {[
                      "Dedicated basement parking for 40 vehicles",
                      "Valet parking available",
                      "Wheelchair accessible entrance and lifts",
                      "Auto/cab drop-off bay on Hill Road",
                      "Nearest metro: BKC Station (10 min by auto)",
                    ].map((p) => (
                      <li key={p} className="font-sans text-sm text-muted-foreground flex gap-2">
                        <span className="text-teal mt-0.5">•</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map + Form */}
          <div className="reveal reveal-delay-2 space-y-8">
            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-card border border-border bg-muted/30 h-64 flex items-center justify-center relative">
              <iframe
                title="NovaLife Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.2234!2d72.8310!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c902e3e53f75%3A0x5b71f23a5f40f1a!2sBandra+West%2C+Mumbai!5e0!3m2!1sen!2sin!4v1234567890"
                className="w-full h-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact Form */}
            <div className="bg-background rounded-2xl p-8 border border-border shadow-soft">
              <h2 className="font-serif text-2xl text-foreground mb-6">Send Us a Message</h2>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-teal" />
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-2">Message Received!</h3>
                  <p className="font-sans text-sm text-muted-foreground">We'll respond within 24 business hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">Name *</label>
                      <input required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-input rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-white" />
                    </div>
                    <div>
                      <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">Phone *</label>
                      <input required type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-input rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-white" />
                    </div>
                  </div>
                  <div>
                    <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">Email</label>
                    <input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-input rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-white" />
                  </div>
                  <div>
                    <label className="font-sans text-xs font-semibold text-foreground/70 uppercase tracking-wider block mb-2">Message *</label>
                    <textarea required rows={4} placeholder="How can we help you?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-input rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors resize-none bg-white" />
                  </div>
                  <button type="submit" className="w-full bg-teal text-white py-3.5 rounded-xl font-semibold font-sans text-sm hover:bg-teal/90 transition-all shadow-teal">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
