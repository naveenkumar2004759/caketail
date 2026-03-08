import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    text: "The wedding cake was absolutely stunning! Every guest loved it.",
    rating: 5,
    occasion: "Wedding Cake",
  },
  
  {
    name: "James L.",
    text: "Best birthday cakes ever. My kids love them!",
    rating: 5,
    occasion: "Birthday Cake",
  },
  {
    name: "Emily R.",
    text: "Croissants are flaky and perfect every time.",
    rating: 5,
    occasion: "Pastries",
  },
];

function TestimonialCard({ t }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg border border-[#E8B4B8]/20 relative"
    data-aos="fade-up"
    data-aos-delay="1000"
    >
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

      <div>
        <p className="font-semibold text-[#3D2B1F] text-sm">{t.name}</p>
        <p className="text-xs text-[#D4845A]">{t.occasion}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      
      <div className="max-w-7xl mx-auto px-4 text-center mb-14">
        <h2 className="text-4xl font-bold text-[#3D2B1F] mb-3"
          data-aos="zoom-in"
          data-aos-delay="500"
        >
          What People Say
        </h2>
        <p className="text-[#7A6455]"
          data-aos="zoom-in"
          data-aos-delay="700"
        >
          Hear from customers who love our cakes.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <TestimonialCard key={t.name} t={t} />
        ))}
      </div>
    </section>
  );
}