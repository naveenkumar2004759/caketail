import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Menu, X } from "lucide-react";

function Header() {
  const { cart, getTotal, clearCart } = useCart();
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const handleOrder = () => {
    if (cart.length === 0) {
      setMessage("❌ Your cart is empty!");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    setMessage("🎉 Order placed successfully!");
    clearCart();

    setTimeout(() => {
      setMessage("");
    }, 4000);
  };

  return (
    <>
      {/* Message */}
      {message && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
          {message}
        </div>
      )}

      {/* HEADER */}
      <header className="sticky top-0 w-full bg-white shadow-md z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>

          {/* Logo */}
          <div className="flex items-center text-gray-900 gap-3">
            <span className="text-3xl">🍰</span>
            <div>
              <h1 className="text-xl font-bold text-amber-800 leading-none">
                Sweet Delights
              </h1>
              <p className="text-xs tracking-widest text-black">BAKERY</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-gray-700 font-medium">
            <a href="#home" className="hover:text-yellow-600 transition">Home</a>
            <a href="#menu" className="hover:text-yellow-600 transition">Menu</a>
            <a href="#about" className="hover:text-yellow-600 transition">About</a>
            <a href="#testimonials" className="hover:text-yellow-600 transition">Testimonials</a>
            <a href="#contact" className="hover:text-yellow-600 transition">Contact</a>
          </nav>

          {/* Cart */}
          <div className="flex items-center gap-6">
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-gray-700">
                🛒 {cart.length} Items
              </p>
              <p className="text-sm font-bold text-amber-600">
                ₹{getTotal()}
              </p>
            </div>

            <button
              onClick={handleOrder}
              className="bg-amber-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-amber-600 transition"
            >
              Order
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE SIDEBAR */}
      {open && (
        <div className="fixed inset-0 z-50 flex">

          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="relative w-64 bg-white h-full shadow-lg p-6">

            <div className="flex justify-between items-center mb-8">
              <h2 className="text-lg font-bold text-amber-700">Menu</h2>
              <button onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>

            <nav className="flex flex-col gap-6 text-gray-700 font-medium">

              <a href="#home" onClick={()=>setOpen(false)}>Home</a>
              <a href="#menu" onClick={()=>setOpen(false)}>Menu</a>
              <a href="#about" onClick={()=>setOpen(false)}>About</a>
              <a href="#testimonials" onClick={()=>setOpen(false)}>Testimonials</a>
              <a href="#contact" onClick={()=>setOpen(false)}>Contact</a>

            </nav>

            <div className="mt-10 border-t pt-6">
              <p className="text-sm font-semibold">
                🛒 {cart.length} Items
              </p>
              <p className="text-amber-600 font-bold">
                ₹{getTotal()}
              </p>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Header;