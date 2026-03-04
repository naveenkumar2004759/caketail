import React from "react";
import { useCart } from "../context/CartContext";
import Header from "./Header";

function Cake() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "White Chocolate Cake",
      price: 800,
      image: "/white.jpg",
    },
    {
      id: 2,
      name: "Brownie Bliss Cake",
      price: 80,
      image: "/brownie.jpg",
    },
    {
      id: 3,
      name: "Chocolate Ganache Dream",
      price: 100,
      image: "/cup cake.jpg",
    },
  ];

  return (
    <>
    

      <div className="bg-amber-100 min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-red-900">
                    {product.name}
                  </h3>

                  <div className="flex justify-between items-center mt-6">
                    <p className="text-xl font-bold text-orange-500">
                      ₹{product.price}
                    </p>

                    <button
                      onClick={() => addToCart(product)}
                      className="bg-orange-400 text-white px-4 py-2 rounded-full hover:bg-orange-500 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Cake;