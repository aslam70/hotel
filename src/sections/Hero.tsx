import { useState, useEffect } from 'react';

const slides = [
  {
    image: '/images/hero-1.jpg',
    subtitle: 'NATIONAL FOOD VILLAGE',
    title: '....best Menu',
  },
  {
    image: '/images/hero-2.jpg',
    subtitle: 'NATIONAL FOOD VILLAGE',
    title: 'Best Place',
  },
  {
    image: '/images/hero-3.jpg',
    subtitle: 'NATIONAL FOOD VILLAGE',
    title: '....best service',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1200px] mx-auto px-6 w-full">
          <div className="max-w-xl">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  index === current
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 absolute'
                }`}
              >
                {index === current && (
                  <>
                    <p
                      className="text-white text-sm font-semibold tracking-[2px] uppercase mb-4"
                      style={{ fontFamily: 'Inter' }}
                    >
                      {slide.subtitle}
                    </p>
                    <h1 className="text-white text-5xl md:text-6xl font-bold mb-8" style={{ fontFamily: 'Inter' }}>
                      {slide.title}
                    </h1>
                    <a
                      href="#menu"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-block bg-black/60 hover:bg-black/80 text-white text-sm uppercase tracking-wider px-8 py-3 transition-all duration-200"
                      style={{ borderRadius: 2 }}
                    >
                      menu
                    </a>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 border border-white ${
              index === current ? 'bg-white' : 'bg-transparent'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
