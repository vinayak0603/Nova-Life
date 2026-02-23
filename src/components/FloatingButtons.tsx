import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, X, Calendar, Phone } from "lucide-react";

const FloatingButtons = () => {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/917039290137?text=Hi%20NovaLife!%20I%27d%20like%20to%20book%20a%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        style={{ backgroundColor: "#25D366" }}
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* Sticky Consultation Button */}
      <Link
        to="/book-consultation"
        className="fixed bottom-6 right-6 z-50 bg-teal text-primary-foreground px-6 py-3 rounded-full font-semibold font-sans text-sm shadow-teal hover:bg-teal/90 transition-all hover:scale-105 flex items-center gap-2"
      >
        <Calendar className="w-4 h-4" />
        Book Consultation
      </Link>

      {/* Live Chat Popup */}
      <div className="fixed bottom-6 left-6 z-50">
        {chatOpen && (
          <div className="bg-white rounded-2xl shadow-2xl w-72 mb-4 overflow-hidden border border-border animate-fade-up">
            <div className="bg-teal px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center overflow-hidden p-1.5">
                  <img src="/assets/images/novalife.png" alt="NovaLife" className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">NovaLife Support</p>
                  <p className="text-white/70 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block"></span>
                    Online — typically replies instantly
                  </p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-white/70 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              <div className="bg-muted rounded-xl p-4 mb-4">
                <p className="font-sans text-sm text-foreground/80 leading-relaxed">
                  👋 Hello! Welcome to NovaLife. How can we assist you today?
                </p>
                <p className="font-sans text-xs text-muted-foreground mt-1">10:30 AM</p>
              </div>
              <div className="space-y-2 mb-4">
                {["Book a Consultation", "Know About IVF", "Check Success Rates"].map((opt) => (
                  <button
                    key={opt}
                    className="w-full text-left px-4 py-2.5 rounded-lg border border-teal/30 text-sm font-medium text-teal hover:bg-teal/5 transition-colors font-sans"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 border border-border rounded-lg px-3 py-2 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-teal"
                />
                <button className="bg-teal text-white px-4 py-2 rounded-lg text-sm hover:bg-teal/90 transition-colors">
                  Send
                </button>
              </div>
            </div>
            <div className="px-5 pb-4 flex gap-3">
              <a href="tel:+912212345678" className="flex-1 flex items-center justify-center gap-2 border border-border rounded-lg py-2 text-sm text-muted-foreground hover:text-teal hover:border-teal transition-colors font-sans">
                <Phone className="w-4 h-4" /> Call Us
              </a>
            </div>
          </div>
        )}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 bg-teal rounded-full flex items-center justify-center shadow-teal hover:scale-110 transition-transform"
          aria-label="Live chat"
        >
          {chatOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <img src="/assets/images/novalife.png" alt="Chat" className="w-8 h-8 brightness-0 invert object-contain" />
          )}
        </button>
      </div>
    </>
  );
};

export default FloatingButtons;
