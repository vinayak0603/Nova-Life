import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Treatments", path: "/treatments" },
  { label: "IVF Process", path: "/ivf-process" },
  { label: "Success Stories", path: "/success-stories" },
  { label: "Facilities", path: "/facilities" },
  { label: "Blog", path: "/blog" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft border-b border-border"
          : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 mt-5">
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="/assets/images/novalife.png"
                alt="NovaLife Logo"
                className="h-[70px] w-auto object-contain transition-opacity group-hover:opacity-80"
              />
            </Link>

            {/* Desktop Nav - Hidden as per user request for Hamburger-only */}
            <div className="hidden">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-medium font-sans tracking-wide transition-colors duration-200 rounded-md hover:text-teal hover:bg-teal/5 ${location.pathname === link.path
                    ? "text-teal"
                    : "text-foreground/70"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+912212345678"
                className="flex items-center gap-2 text-lg font-semibold text-foreground/100 hover:text-teal transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 22 1234 5678
              </a>
              <Link
                to="/book-consultation"
                className="bg-teal text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold font-sans hover:bg-teal/90 transition-all shadow-teal hover:shadow-lg hover:-translate-y-0.5"
              >
                Book Consultation
              </Link>
            </div>

            {/* Navbar Toggle - Always visible */}
            <button
              className={`p-2 rounded-md transition-colors ${location.pathname === "/" && !isScrolled && !isMenuOpen
                ? "text-white font-bold"
                : "text-foreground"
                } hover:text-teal`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6 text-xl font-bold" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Navigation Drawer - Always accessible */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
      >
        <div
          className="absolute inset-0 bg-black/30 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-80 bg-white shadow-2xl transition-transform duration-300 ${isMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <div className="p-6 pt-24">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 rounded-lg text-base font-medium font-sans transition-colors ${location.pathname === link.path
                    ? "bg-teal/10 text-teal"
                    : "text-foreground/70 hover:bg-muted hover:text-teal"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-6 pt-6 border-t border-border">
                <Link
                  to="/book-consultation"
                  className="flex items-center justify-center bg-teal text-primary-foreground px-6 py-3 rounded-full text-base font-semibold font-sans w-full hover:bg-teal/90 transition-all"
                >
                  Book Consultation
                </Link>
                <a
                  href="tel:+912212345678"
                  className="flex items-center justify-center gap-2 mt-3 text-sm text-muted-foreground hover:text-teal transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +91 22 1234 5678
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
