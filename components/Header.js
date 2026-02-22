import React from "react";

function Header() {
  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="text-3xl">🍰</span>
          <div>
            <h1 className="text-xl font-bold text-gray-800 leading-none">
              Sweet Delights
            </h1>
            <p className="text-xs tracking-widest text-gray-500">BAKERY</p>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <a href="#" className="hover:text-yellow-600 transition">Home</a>
          <a href="#" className="hover:text-pink-600 transition">Menu</a>
          <a href="#" className="hover:text-pink-600 transition">About</a>
          <a href="#" className="hover:text-pink-600 transition">Testimonials</a>
          <a href="#" className="hover:text-pink-600 transition">Contact</a>
        </nav>

        {/* Button */}
        <button className="bg-pink-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-700 transition">
          Order Now
        </button>

      </div>
    </header>
  );
}

export default Header;