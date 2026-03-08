import React, { useState } from "react";
import { useCart } from "../context/CartContext";

function Header() {
  const { cart, getTotal, clearCart } = useCart();
  const [message, setMessage] = useState("");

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
      {/* Success / Error Message */}
      {message && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
          {message}
        </div>
      )}

      <header className="sticky top-0 w-full bg-white shadow-md z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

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

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-gray-700 font-medium">
            <a href="" className="hover:text-yellow-600 hover:scale-110 transition">Home</a>
            <a href="#menu" className="hover:text-yellow-600 hover:scale-110 transition">Menu</a>
            <a href="#about" className="hover:text-yellow-600 hover:scale-110 transition">About</a>
            <a href="#testimonials" className="hover:text-yellow-600 hover:scale-110 transition">Testimonials</a>
            <a href="#contact" className="hover:text-yellow-600 hover:scale-110 transition">Contact</a>
          </nav>

          {/* Cart + Order */}
          <div className="flex items-center gap-6">

            <div className="text-right">
              <p className="text-sm font-semibold text-gray-700">
                🛒 {cart.length} Items
              </p>
              <p className="text-sm font-bold text-amber-600">
                ₹{getTotal()}
              </p>
            </div>

            <button
              onClick={handleOrder}
              className="bg-amber-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-amber-600 transition duration-300"
            >
              Order Now
            </button>

          </div>
        </div>
      </header>
    </>
  );
}

export default Header;