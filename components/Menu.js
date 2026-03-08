import { Cake, Cookie, Croissant, CakeSlice, Wheat, IceCreamCone } from "lucide-react";

const categories = [
  {
    name: "Wedding Cakes",
    description: "Elegant multi-tier masterpieces for your special day",
    icon: <Cake className="w-8 h-8" />,
    items: "12 designs",
  },
  {
    name: "Birthday Cakes",
    description: "Fun, colorful cakes to make every birthday memorable",
    icon: <CakeSlice className="w-8 h-8" />,
    items: "20+ flavors",
  },
  {
    name: "Cupcakes",
    description: "Perfectly portioned treats with creative toppings",
    icon: <IceCreamCone className="w-8 h-8" />,
    items: "15 varieties",
  },
  {
    name: "Pastries",
    description: "Flaky croissants, danishes, and French delicacies",
    icon: <Croissant className="w-8 h-8" />,
    items: "18 options",
  },
  {
    name: "Artisan Bread",
    description: "Freshly baked sourdough, baguettes, and more",
    icon: <Wheat className="w-8 h-8" />,
    items: "10 types",
  },
  {
    name: "Cookies & Treats",
    description: "Classic cookies, brownies, and sweet bites",
    icon: <Cookie className="w-8 h-8" />,
    items: "25+ flavors",
  },
];

function CategoryCard({ category }) {
  return (
    <>
    <div className="group relative bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-[#E8B4B8]/20 overflow-hidden">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#D4845A]/5 rounded-full group-hover:scale-150 transition-transform duration-700" />

      <div className="relative z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4845A]/10 text-[#D4845A] rounded-2xl mb-5 group-hover:bg-[#D4845A] group-hover:text-white transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
          {category.icon}
        </div>

        <h3
          className="text-xl font-semibold text-[#3D2B1F] mb-2"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {category.name}
        </h3>

        <p
          className="text-[#7A6455] text-sm mb-4 leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {category.description}
        </p>

        <span
          className="inline-block text-xs font-medium text-[#D4845A] bg-[#D4845A]/10 px-4 py-1.5 rounded-full"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {category.items}
        </span>
      </div>
    </div>
    </>
  );
}

export default function MenuCategories() {
  return (
    <section id="menu" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="text-[#D4845A] text-sm tracking-widest uppercase mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            What We Offer
          </p>

          <h2
            className="text-4xl md:text-5xl font-bold text-[#3D2B1F] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
            data-aos="zoom-in"
            data-aos-delay="600"
          >
            Our Menu
          </h2>

          <p
            className="text-[#7A6455] max-w-2xl mx-auto text-base"
            style={{ fontFamily: "'Inter', sans-serif" }}
            data-aos="zoom-in"
            data-aos-delay="800"
          >
            From classic favorites to creative new flavors, explore our
            handcrafted categories of baked goodness.
          </p>

          <div className="w-20 h-1 bg-[#D4845A] mx-auto mt-6 rounded-full" data-aos="zoom-in" data-aos-delay="800" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        data-aos="fade-up"
        data-aos-delay="1000"
        >
          {categories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}