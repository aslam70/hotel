import { Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Address */}
          <div>
            <h4 className="text-[#E63946] font-semibold text-base mb-4" style={{ fontFamily: 'Inter' }}>
              Address
            </h4>
            <div className="text-[#333] text-sm space-y-1">
              <p>Hatikumrul</p>
              <p>Solonga</p>
              <p>Sirajgonj</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#E63946] font-semibold text-base mb-4" style={{ fontFamily: 'Inter' }}>
              Contact
            </h4>
            <div className="text-[#333] text-sm space-y-1">
              <p>01723504941</p>
              <p className="text-[#E63946]">info@foodvillage.com</p>
              <p>Online Food Order</p>
              <p>01723504941</p>
            </div>
          </div>

          {/* Open Hours */}
          <div className="relative rounded-lg overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url(/images/hero-3.jpg)' }}
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 p-5 text-white">
              <h4 className="font-semibold text-base mb-4" style={{ fontFamily: 'Inter' }}>
                Open Hours
              </h4>
              <div className="text-sm space-y-1">
                <p>Open 24 hours</p>
                <p className="font-medium">Saturday to Friday</p>
                <p>7 Days</p>
                <p className="font-medium mt-2">Saturday - Sunday</p>
                <p>11:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

          {/* Social & Copyright */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <a
                href="https://www.facebook.com/profile.php?id=61558733292139"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#E63946] transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://x.com/search?q=National+Food+Village+Hatikumrul"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#E63946] transition-colors"
                aria-label="Twitter / X"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.instagram.com/explore/tags/nationalfoodvillage/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#E63946] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.google.com/maps/search/National+Food+Village+Hatikumrul+Sirajganj"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#E63946] transition-colors"
                aria-label="Find us on Google Maps"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </a>
            </div>
            <div className="text-[#333] text-sm">
              <p>Copyright © 2026</p>
              <p className="font-medium">National Food Village</p>
              <p className="text-gray-400 text-xs mt-2">
                Design:{" "}
                <a href="#" className="text-[#E63946] hover:underline">
                  City Tech IT
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
