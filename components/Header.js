import React from "react";
import { useCart } from "../context/CartContext";

function Header() {
  const { cart, getTotal, clearCart } = useCart();

  const handleOrder = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    alert("🎉 Order Placed Successfully!");
    clearCart();
  };

  return (
    <header className="sticky top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-xl font-bold text-amber-800">
          🍰 Sweet Delights
        </h1>

        {/* Cart Section */}
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="font-semibold">🛒 {cart.length} Items</p>
            <p className="font-bold text-amber-600">
              ₹{getTotal()}
            </p>
          </div>

          <button
            onClick={handleOrder}
            className="bg-amber-500 text-white px-5 py-2 rounded-full hover:bg-amber-600 transition"
          >
            Order Now
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;