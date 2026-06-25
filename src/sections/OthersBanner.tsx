import { useEffect, useRef, useState } from 'react';

export default function OthersBanner() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`relative py-16 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ backgroundColor: '#1A1A1A' }}
    >
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'url(/images/hero-3.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      <div className="relative z-10 text-center">
        <h3 className="text-white text-2xl md:text-3xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display' }}>
          Others Menu
        </h3>
        <p className="text-[#F5A623] text-base font-medium">200+ Item</p>
      </div>
    </section>
  );
}
