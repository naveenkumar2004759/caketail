import React, { useState } from "react";
import { useCart } from "../context/CartContext";

function Cake() {
  const { addToCart } = useCart();
  const [message, setMessage] = useState("");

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
    {
      id: 4,
      name: "Birthday Delight Cake",
      price: 200,
      image: "/birthday.png",
    },
    {
      id: 5,
      name: "Wedding Elegance Cake",
      price: 300,
      image: "/wedding.jpg",
    },
    {
      id: 6,
      name: "Chocolate Ganache Dream",
      price: 400,
      image: "/pandry.jpg",
    },
  ];

  const handleAdd = (product) => {
    addToCart(product);
    setMessage(`${product.name} added to cart ✅`);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <>
      {/* Notification Message */}
      {message && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {message}
        </div>
      )}

      <section id="cake" className="bg-[#ffe7c1] min-h-screen py-16">
        <div>
          <h2
            className="text-xl mt-10 font-bold text-red-400 text-center tracking-wide uppercase"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            Our Specialties
          </h2>

          <h1
            className="text-4xl mt-5 md:text-5xl font-bold text-black font-[Pacifico] text-center"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            Featured Creations
          </h1>

          <p
            className="mt-5 text-gray-500 max-w-2xl mx-auto text-center"
            data-aos="zoom-in"
            data-aos-delay="600"
          >
            Discover our most loved bakes — each one crafted with premium
            ingredients and a whole lot of heart.
          </p>

          <div 
            data-aos="zoom-in"
            data-aos-delay="600"
            className="w-20 h-1 mx-auto mt-6 mb-16 bg-gradient-to-r from-red-400 to-yellow-400 rounded-full"
          ></div>

          <div className="max-w-7xl mx-auto px-6">
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
              data-aos="fade-up"
              data-aos-delay="800"
            >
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
                        onClick={() => handleAdd(product)}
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
      </section>
    </>
  );
}

export default Cake;