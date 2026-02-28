import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Star, Quote, Send } from "lucide-react";

/* ── Testimonials Data ── */
const testimonials = [
  {
    name: "Sarah M.",
    text: "The wedding cake was absolutely stunning! Not only was it beautiful, but every guest raved about the flavor.",
    rating: 5,
    occasion: "Wedding Cake",
  },
  {
    name: "James L.",
    text: "I've been ordering birthday cakes from here for 3 years now. The chocolate cake is amazing!",
    rating: 5,
    occasion: "Birthday Cake",
  },
  {
    name: "Emily R.",
    text: "Their croissants are the best I've had outside of Paris! Flaky, buttery perfection.",
    rating: 5,
    occasion: "Pastries",
  },
   {
    name: "Emily R.",
    text: "Their croissants are the best I've had outside of Paris! Flaky, buttery perfection.",
    rating: 5,
    occasion: "Pastries",
  }
];

/* ── Testimonial Card ── */
function TestimonialCard({ t }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition border border-[#E8B4B8]/20 relative">
      <Quote className="absolute top-4 right-4 w-8 h-8 text-[#E8B4B8]/30" />

      <div className="flex mb-4">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            className={`w-4 h-4 ${
              s <= t.rating
                ? "fill-[#D4845A] text-[#D4845A]"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>

      <p className="text-[#7A6455] mb-6 italic">"{t.text}"</p>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#D4845A]/10 rounded-full flex items-center justify-center text-[#D4845A] font-bold text-sm">
          {t.name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-[#3D2B1F] text-sm">{t.name}</p>
          <p className="text-xs text-[#D4845A]">{t.occasion}</p>
        </div>
      </div>
    </div>
  );
}

/* ── Contact Info ── */
const contactInfo = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Visit Us",
    detail: "123 Baker Street, Sweet Town",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Call Us",
    detail: "(555) 123-4567",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email Us",
    detail: "hello@sweetdelights.com",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Hours",
    detail: "Mon-Sat: 7AM-8PM | Sun: 8AM-6PM",
  },
];

/* ── Main Component ── */
export default function Cont() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Message sent successfully 🎉");

    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <>
      {/* ───────── Testimonials ───────── */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-[#3D2B1F] mb-3">
              What People Say
            </h2>
            <p className="text-[#7A6455]">
              Hear from customers who celebrate with our cakes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Contact Section ───────── */}
      <section id="contact" className="py-20 bg-[#F9F5F0]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-semibold mb-6">Send Us a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="Phone"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                placeholder="Your message..."
                required
                rows="4"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <button className="w-full bg-[#D4845A] text-white py-3 rounded-full flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="flex gap-4 bg-white p-6 rounded-2xl shadow-sm"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-[#D4845A]/10 text-[#D4845A] rounded-lg">
                  {info.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-[#3D2B1F]">
                    {info.title}
                  </h4>
                  <p className="text-sm text-[#7A6455]">{info.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}