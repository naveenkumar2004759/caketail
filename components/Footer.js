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

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // ✅ API call to MongoDB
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
        alert("Subscribed successfully 🎉");
        setEmail("");
      } else {
        alert(data.message || "Failed to subscribe");
      }
    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <footer className="bg-[#3D2B1F] text-white">
      {/* Newsletter */}
      <div className="bg-[#D4845A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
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
            <button className="bg-[#3D2B1F] px-6 py-2 rounded-full">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* rest of your footer unchanged */}
    </footer>
  );
}