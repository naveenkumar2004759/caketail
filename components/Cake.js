
import React from 'react'

function Cake() {
  return (
    
    <div className="bg-amber-100" >
  <h2 className="text-center  text-xl py-10 mt-30 font-sans font-bold text-red-400 justify-between">Our Specialties</h2>
  <h1 style={{ fontFamily: "Pacifico, cursive", fontSize: "3rem", color: "#000000", marginTop: "-20px" }} className="text-center">Featured Creations</h1>
  <p className="text-center text-gray-500  mt-5 mb-6">Discover our most loved bakes — each one crafted with premium ingredients and a whole lot of heart.</p>
  <div className="w-20 h-1 mx-auto bg-gradient-to-r from-red-400 to-yellow-400 rounded-full"></div>


<div className="max-w-7xl mx-auto px-6 py-16">

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

    {/* CARD  1*/}
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group transition duration-300 hover:shadow-2xl">

      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src="/white.jpg"
          alt="Chocolate Cake"
          className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-orange-400 text-white text-sm px-4 py-1 rounded-full">
          Bestseller
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-orange-500 text-sm tracking-wide uppercase">
          Cakes
        </p>

        <h3 className="text-2xl font-serif mt-2 text-red-900">
          White Chocolate Cake
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 text-orange-400">
          ★★★★★
          <span className="text-gray-500 text-sm ml-1">(5)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-2xl font-semibold text-orange-500">₹800</p>

          <button className="border border-orange-400 text-orange-500 px-5 py-2 rounded-full hover:bg-orange-400 hover:text-white transition duration-300">
            Add to Cart
          </button>
        </div>

      </div>

    </div>

    {/* Duplicate card 2 more times */}
    
    {/* CARD  2*/}
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group transition duration-300 hover:shadow-2xl">

      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src="/brownie.jpg"
          alt="Chocolate Cake"
          className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-orange-400 text-white text-sm px-4 py-1 rounded-full">
          Bestseller
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-orange-500 text-sm tracking-wide uppercase">
          Cakes
        </p>

        <h3 className="text-2xl font-serif mt-2 text-red-900">
          Brownie Bliss Cake
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 text-orange-400">
          ★★★★★
          <span className="text-gray-500 text-sm ml-1">(5)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-2xl font-semibold text-orange-500">₹80</p>

          <button className="border border-orange-400 text-orange-500 px-5 py-2 rounded-full hover:bg-orange-400 hover:text-white transition duration-300">
            Add to Cart
          </button>
        </div>

      </div>

    </div>



    {/* CARD 3*/}
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group transition duration-300 hover:shadow-2xl">

      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src="/cup cake.jpg"
          alt="Chocolate Cake"
          className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-orange-400 text-white text-sm px-4 py-1 rounded-full">
          Bestseller
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-orange-500 text-sm tracking-wide uppercase">
          Cakes
        </p>

        <h3 className="text-2xl font-serif mt-2 text-red-900">
          Chocolate Ganache Dream
        </h3>

        {/* Rating */}
        <div className="flex  items-center gap-1 mt-2 text-orange-400">
          ★★★★★
          <span className="text-gray-500 text-sm ml-1">(5)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-2xl font-semibold text-orange-500">₹100</p>

          <button className="border border-orange-400 text-orange-500 px-5 py-2 rounded-full hover:bg-orange-400 hover:text-white transition duration-300">
            Add to Cart
          </button>
        </div>

      </div>

    </div>  


  </div>
  
</div>

<div className="max-w-7xl mx-auto px-6 py-16">

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

    {/* CARD  4*/}
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group transition duration-300 hover:shadow-2xl">

      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src="/white.jpg"
          alt="Chocolate Cake"
          className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-orange-400 text-white text-sm px-4 py-1 rounded-full">
          Bestseller
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-orange-500 text-sm tracking-wide uppercase">
          Cakes
        </p>

        <h3 className="text-2xl font-serif mt-2 text-red-900">
          White Chocolate Cake
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 text-orange-400">
          ★★★★★
          <span className="text-gray-500 text-sm ml-1">(5)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-2xl font-semibold text-orange-500">₹800</p>

          <button className="border border-orange-400 text-orange-500 px-5 py-2 rounded-full hover:bg-orange-400 hover:text-white transition duration-300">
            Add to Cart
          </button>
        </div>

      </div>

    </div>

    {/* Duplicate card 2 more times */}
    
    {/* CARD  5*/}
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group transition duration-300 hover:shadow-2xl">

      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src="/brownie.jpg"
          alt="Chocolate Cake"
          className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-orange-400 text-white text-sm px-4 py-1 rounded-full">
          Bestseller
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-orange-500 text-sm tracking-wide uppercase">
          Cakes
        </p>

        <h3 className="text-2xl font-serif mt-2 text-red-900">
          Brownie Bliss Cake
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 text-orange-400">
          ★★★★★
          <span className="text-gray-500 text-sm ml-1">(5)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-2xl font-semibold text-orange-500">₹80</p>

          <button className="border border-orange-400 text-orange-500 px-5 py-2 rounded-full hover:bg-orange-400 hover:text-white transition duration-300">
            Add to Cart
          </button>
        </div>

      </div>

    </div>



    {/* CARD 6*/}
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group transition duration-300 hover:shadow-2xl">

      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src="/cup cake.jpg"
          alt="Chocolate Cake"
          className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-orange-400 text-white text-sm px-4 py-1 rounded-full">
          Bestseller
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-orange-500 text-sm tracking-wide uppercase">
          Cakes
        </p>

        <h3 className="text-2xl font-serif mt-2 text-red-900">
          Chocolate Ganache Dream
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 text-orange-400">
          ★★★★★
          <span className="text-gray-500 text-sm ml-1">(5)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-2xl font-semibold text-orange-500">₹100</p>

          <button className="border border-orange-400 text-orange-500 px-5 py-2 rounded-full hover:bg-orange-400 hover:text-white transition duration-300">
            Add to Cart
          </button>
        </div>

      </div>

    </div>  


  </div>
  
</div>
</div>

  )
}

export default Cake
