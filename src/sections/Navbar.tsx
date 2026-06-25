import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'MENU', href: '#menu' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'gallery', 'menu', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
      style={{ height: 70 }}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <a href="#home" onClick={() => scrollTo('#home')} className="flex items-center gap-1 shrink-0">
          <div className="flex flex-col leading-tight">
            <div className="flex items-center">
              <span className="text-[#4CAF50] text-2xl font-bold" style={{ fontFamily: 'Inter' }}>N</span>
              <span className="text-[#E63946] text-xl font-bold italic" style={{ fontFamily: 'Inter' }}>F</span>
              <span className="text-[#333] text-sm font-medium ml-0.5">ood</span>
            </div>
            <span className="text-[#4CAF50] text-xs font-medium tracking-wider">Village</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
              className={`text-sm font-medium tracking-wider transition-colors duration-200 ${
                activeSection === link.href.replace('#', '')
                  ? 'text-[#E63946]'
                  : 'text-[#333] hover:text-[#E63946]'
              }`}
              style={{ fontFamily: 'Inter' }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:01723504941" className="flex items-center gap-1.5 text-sm text-[#333] hover:text-[#E63946] transition-colors">
            <Phone size={14} />
            <span>01723504941</span>
          </a>
          <a
            href="https://wa.me/8801723504941"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#E63946] hover:bg-[#D32F3F] text-white text-sm font-medium px-6 py-2.5 transition-all duration-200 hover:scale-[1.02]"
            style={{ borderRadius: 2 }}
          >
            Reserve a table
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-[#333]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-[70px] bg-white z-40 p-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className={`text-lg font-medium tracking-wider py-2 border-b border-gray-100 ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#E63946]'
                    : 'text-[#333]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a href="tel:01723504941" className="flex items-center gap-2 text-[#333] py-2">
              <Phone size={16} />
              <span>01723504941</span>
            </a>
            <a
              href="https://wa.me/8801723504941"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#E63946] text-white text-center font-medium py-3 mt-2"
            >
              Reserve a table
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
