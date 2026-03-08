import { Heart, Award, Clock, Users } from "lucide-react";


const stats = [
  { icon: <Clock className="w-5 h-5" />, value: "15+", label: "Years of Baking" },
  { icon: <Heart className="w-5 h-5" />, value: "50K+", label: "Happy Customers" },
  { icon: <Award className="w-5 h-5" />, value: "200+", label: "Unique Recipes" },
  { icon: <Users className="w-5 h-5" />, value: "25", label: "Expert Bakers" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#F9F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group" 
          data-aos="fade-up"
          data-aos-delay="400"
          >
            <div className="absolute -inset-4 bg-[#D4845A]/10 rounded-3xl rotate-3 group-hover:rotate-1 transition-transform duration-700" />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/story.png"
                alt="Our Bakery"
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
               
              />
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <p
                  className="text-2xl font-bold text-[#D4845A]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  
                >
                  Est. 2010
                </p>
                <p
                  className="text-xs text-[#7A6455]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  
                >
                  Baking with love since day one
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          
          <div>
            <p
              className="text-[#D4845A] text-sm tracking-widest uppercase mb-3"
              style={{ fontFamily: "'Inter', sans-serif" }}
              data-aos="zoom-in"
                  data-aos-delay="600"
            >
              Our Story
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#3D2B1F] mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
              data-aos="zoom-in"
                  data-aos-delay="800"
            >
              Where Every Bite{" "}
              <span
                className="text-[#D4845A] italic"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Tells a Story
              </span>
            </h2>

            <div className="space-y-4 mb-10">
              <p
                className="text-[#7A6455] leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
                data-aos="zoom-in"
                  data-aos-delay="1000"
              >
                Sweet Delights Bakery was born from a simple dream — to bring
                joy to every table through the art of baking. What started as a
                small kitchen experiment has blossomed into a beloved community
                bakery.
              </p>
              <p
                className="text-[#7A6455] leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
                data-aos="zoom-in"
                  data-aos-delay="1000"
              >
                We use only the finest locally-sourced ingredients, real butter,
                farm-fresh eggs, and premium chocolate. Every recipe has been
                perfected over years of passionate baking, and every cake is
                decorated by hand with meticulous attention to detail.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6"
            data-aos="fade-up"
            data-aos-delay="100"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex items-center justify-center w-10 h-10 bg-[#D4845A]/10 text-[#D4845A] rounded-lg">
                    {stat.icon}
                  </div>
                  <div>
                    <p
                      className="text-2xl font-bold text-[#3D2B1F]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {stat.value}
                    </p>
                    <p
                      className="text-xs text-[#7A6455]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}