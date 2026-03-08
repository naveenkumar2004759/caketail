import { useState } from "react";
import { Cake, Instagram, Facebook, Twitter, Heart } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const menuLinks = [
  "Wedding Cakes",
  "Birthday Cakes",
  "Cupcakes",
  "Pastries",
  "Artisan Bread",
  "Cookies",
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("🎉 Subscribed successfully!");
        setEmail("");
      } else {
        setMessage(data.message || "❌ Failed to subscribe");
      }

      setTimeout(() => {
        setMessage("");
      }, 3000);

    } catch (error) {
      setMessage("⚠️ Server error");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <>
      {/* Notification */}
      {message && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {message}
        </div>
      )}

      <footer className="bg-[#3D2B1F] text-white">
        
        {/* Newsletter */}
        <div className="bg-[#D4845A]">
          <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-1">Stay in the Loop</h3>
              <p className="text-white/80 text-sm">
                Subscribe for exclusive offers and updates
              </p>
            </div>

            <form onSubmit={handleNewsletter} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="px-4 py-2 rounded-full bg-white/20 border border-white/30 placeholder:text-white/60 text-white"
              />

              <button className="bg-[#3D2B1F] px-6 py-2 rounded-full hover:bg-black transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Footer Content */}
        <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Logo */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Cake className="w-7 h-7 text-[#D4845A]" />
              <span className="text-xl font-bold">Sweet Delights</span>
            </div>

            <p className="text-white/60 text-sm mb-6">
              Handcrafted baked goods made with love and the finest ingredients.
            </p>

            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 bg-white/10 hover:bg-[#D4845A] rounded-full flex items-center justify-center"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/60 hover:text-[#D4845A] text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-semibold mb-4">Our Menu</h4>
            <ul className="space-y-2">
              {menuLinks.map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo("#menu")}
                    className="text-white/60 hover:text-[#D4845A] text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-semibold mb-4">Opening Hours</h4>
            <div className="text-white/60 text-sm space-y-2">
              <div className="flex justify-between">
                <span>Mon - Fri</span>
                <span>7AM - 8PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>7AM - 8PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>8AM - 6PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 py-6 text-center text-white/40 text-xs flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-4">
          <p className="flex items-center gap-1">
            © 2026 Sweet Delights Bakery. Made with
            <Heart className="w-3 h-3 fill-[#D4845A] text-[#D4845A]" />
          </p>

          <div className="flex gap-6 mt-2 md:mt-0">
            <button>Privacy Policy</button>
            <button>Terms of Service</button>
          </div>
        </div>

      </footer>
    </>
  );
}