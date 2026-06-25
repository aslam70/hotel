import { useEffect, useRef, useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!form.message.trim()) newErrors.message = 'Message cannot be empty';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fill in all required fields correctly.');
      return;
    }

    setLoading(true);

    // Simulate a short delay then open WhatsApp with the message
    await new Promise((r) => setTimeout(r, 800));

    const waText = encodeURIComponent(
      `*New Message from Website*\n\n*Name:* ${form.name}\n*Email:* ${form.email}\n*Phone:* ${form.phone}\n\n*Message:*\n${form.message}`
    );
    const waUrl = `https://wa.me/8801723504941?text=${waText}`;

    setLoading(false);
    setForm(INITIAL_FORM);
    setErrors({});

    toast.success('Message sent! Redirecting to WhatsApp…', {
      description: 'You will be connected with us on WhatsApp.',
      duration: 3000,
    });

    setTimeout(() => window.open(waUrl, '_blank'), 1000);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 bg-[#F5F5F5] transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left - Map */}
          <div className="rounded-lg overflow-hidden h-[400px] bg-gray-200 shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3636.8149487523447!2d89.58125207600614!3d24.37976197780789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fdd0a6f4f7a4e9%3A0x0!2sHatikumrul%2C%20Sirajganj!5e0!3m2!1sen!2sbd!4v1719157600000!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="National Food Village — Hatikumrul, Sirajganj"
            />
          </div>

          {/* Right - Form */}
          <div>
            <h2 className="section-heading mb-8">Contact Us</h2>
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>

              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full name *"
                  className={`w-full bg-transparent border-b py-3 text-[#333] placeholder-gray-400 focus:outline-none transition-colors ${
                    errors.name ? 'border-red-500' : 'border-gray-300 focus:border-[#E63946]'
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email address *"
                  className={`w-full bg-transparent border-b py-3 text-[#333] placeholder-gray-400 focus:outline-none transition-colors ${
                    errors.email ? 'border-red-500' : 'border-gray-300 focus:border-[#E63946]'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Contact No: *"
                  className={`w-full bg-transparent border-b py-3 text-[#333] placeholder-gray-400 focus:outline-none transition-colors ${
                    errors.phone ? 'border-red-500' : 'border-gray-300 focus:border-[#E63946]'
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your Message *"
                  rows={4}
                  className={`w-full bg-transparent border-b py-3 text-[#333] placeholder-gray-400 focus:outline-none transition-colors resize-none ${
                    errors.message ? 'border-red-500' : 'border-gray-300 focus:border-[#E63946]'
                  }`}
                />
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#E63946] hover:bg-[#D32F3F] disabled:opacity-70 disabled:cursor-not-allowed text-white font-medium py-3.5 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.01]"
                style={{ borderRadius: 2 }}
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-gray-400 text-xs text-center">
                Your message will be sent via WhatsApp to our team.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
