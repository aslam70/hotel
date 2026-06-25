import { useEffect, useRef, useState } from 'react';

const galleryImages = [
  { src: '/images/gallery-1.jpg', alt: 'Aerial night view of bus stand' },
  { src: '/images/gallery-2.jpg', alt: 'Restaurant building at night' },
  { src: '/images/gallery-3.jpg', alt: 'Front view with signboard' },
  { src: '/images/gallery-4.jpg', alt: 'Wide night view' },
  { src: '/images/gallery-5.jpg', alt: 'Side view with buses' },
  { src: '/images/gallery-6.jpg', alt: 'Night view of bus stand' },
];

export default function Gallery() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      ref={ref}
      className={`py-20 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ backgroundColor: '#D4867A' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="section-heading text-center mb-12">Photo Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
