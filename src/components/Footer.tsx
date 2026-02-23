import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* CTA Banner */}
      <div className="bg-teal py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4 leading-tight">
            Take The First Step Today
          </h2>
          <p className="font-sans text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Your journey to parenthood begins with a single conversation. Our team is here to guide you with compassion and expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/book-consultation"
              className="bg-white text-teal px-8 py-3.5 rounded-full font-semibold font-sans text-base hover:bg-ivory transition-all shadow-lg"
            >
              Book Free Consultation
            </Link>
            <a
              href="https://wa.me/912212345678"
              className="border-2 border-white text-white px-8 py-3.5 rounded-full font-semibold font-sans text-base hover:bg-white/10 transition-all"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="mb-5">
              <img
                src="/assets/images/novalife.png"
                alt="NovaLife Logo"
                className="h-12 w-auto brightness-0 invert object-contain mb-2"
              />
              <span className="block font-sans text-[10px] tracking-[0.2em] text-white/50 uppercase">
                Fertility & IVF Center
              </span>
            </div>
            <p className="font-sans text-white/60 text-sm leading-relaxed mb-6">
              Where Hope Begins. Compassionate, evidence-based fertility care with 18+ years of transforming lives in Mumbai.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-5 tracking-wide text-sm uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "About Dr. Meera Shah", path: "/about" },
                { label: "IVF Treatment", path: "/treatments" },
                { label: "IVF Process", path: "/ivf-process" },
                { label: "Success Stories", path: "/success-stories" },
                { label: "Our Facilities", path: "/facilities" },
                { label: "Book Consultation", path: "/book-consultation" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-sans text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-5 tracking-wide text-sm uppercase">
              Treatments
            </h4>
            <ul className="space-y-3">
              {["IVF Treatment", "IUI", "ICSI", "Egg Freezing", "Embryo Freezing", "Donor Programs", "Male Infertility", "PCOS Care"].map((t) => (
                <li key={t}>
                  <Link
                    to="/treatments"
                    className="font-sans text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-5 tracking-wide text-sm uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-teal-light shrink-0 mt-0.5" />
                <span className="font-sans text-sm text-white/60 leading-relaxed">
                  NovaLife IVF Center, 4th Floor, Sunrise Medical Tower, Bandra West, Mumbai — 400050
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-teal-light shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+912212345678" className="font-sans text-sm text-white/60 hover:text-white transition-colors block">
                    +91 22 1234 5678
                  </a>
                  <a href="tel:+919876543210" className="font-sans text-sm text-white/60 hover:text-white transition-colors block">
                    +91 98765 43210 (Emergency)
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-teal-light shrink-0 mt-0.5" />
                <a href="mailto:care@novalife.in" className="font-sans text-sm text-white/60 hover:text-white transition-colors">
                  care@novalife.in
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-teal-light shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans text-sm text-white/60 block">Mon–Sat: 9:00 AM – 7:00 PM</span>
                  <span className="font-sans text-sm text-white/60 block">Sun: 10:00 AM – 2:00 PM</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="border-t border-white/10 py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-6 mb-6">
            {["NABH Accredited", "ISO 9001:2015", "ICMR Registered", "JCI Standards", "4.8★ Google Rating"].map((badge) => (
              <span key={badge} className="font-sans text-xs text-white/40 border border-white/20 px-4 py-2 rounded-full">
                {badge}
              </span>
            ))}
          </div>
          <p className="font-sans text-xs text-white/30 text-center leading-relaxed max-w-3xl mx-auto">
            © 2025 NovaLife Fertility & IVF Center. All rights reserved. This website is for informational purposes only and does not constitute medical advice. Consult our specialists for personalized guidance. Results may vary. Success rates are based on clinical data.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
