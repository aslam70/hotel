import { useEffect, useRef, useState } from 'react';

export default function About() {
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
      id="about"
      ref={ref}
      className={`py-20 bg-white transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <div>
            <h2 className="section-heading mb-6">About Us</h2>
            <p className="bengali-text text-[15px] text-[#333] leading-relaxed">
              উত্তরবঙ্গের প্রবেশদার সিরাজগঞ্জের হাটিকুমরুলে অবস্থিত ন্যাশনাল ফুড ভিলেজ হাইওয়ে রেস্টুরেন্ট বর্তমান সময়ের বহুল পরিচত ও আলোচিত এক নাম। ২০২৪ সালের ফেব্রুয়ারিতে আমাদের পথচলা শুরু করে এই অল্প সময়েই যাত্রীসেবায় আস্থা অর্জনে সক্ষম হয়েছে আমাদের প্রিয় প্রতিষ্ঠানটি। পরিস্কার-পরিচ্ছন্নতার পাশাপাশি বিভিন্নধরনের মুখরোচক খাবার ও মিষ্টান্নে অভিভূত সেবাগ্রহীতারা। আমাদের এই সেবাদানের ধারা অব্যাহত রাখতে চাই আমরা, একইসাথে প্রাণপ্রিয় প্রতিষ্ঠানটির উত্তরোত্তর সাফল্য কামনা করি ধন্যবাদ.
            </p>
          </div>

          {/* Right - Image */}
          <div className="overflow-hidden rounded-lg">
            <img
              src="/images/about-building.jpg"
              alt="National Food Village Building"
              className="w-full h-auto object-cover rounded-lg hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
