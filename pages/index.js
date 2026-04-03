import React from "react";
import Head from "next/head";
import Header from "@/components/Header";
import Cake from "@/components/Cake";
import Story from "@/components/Story";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";
import Cont from "@/components/Cont";
import Test from "@/components/Test";

function Home() {
  return (
    <>
      <Head>
        <title>Sweet Delights Bakery</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap"
          rel="stylesheet"
        />
      </Head>

      <Header />

      <section id="home"></section>

      {/* HERO SECTION */}
      <div className="relative w-full min-h-screen overflow-hidden">

        {/* Background Image */}
        <img
          src="/backey.png"
          alt="bakery"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(50,48,44,0.6)] to-[rgba(0,0,0,0.3)]"></div>

        {/* Text Content */}
        <div className="relative flex flex-col items-center justify-center text-center px-6 min-h-screen">

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-[#f4ba5d] text-lg md:text-3xl tracking-widest font-serif"
          >
            Welcome To
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="500"
            className="text-white text-5xl md:text-8xl font-serif mt-3"
          >
            Sweet Delights
          </h1>

          <h3
            data-aos="fade-up"
            data-aos-delay="700"
            className="text-[#fac97b] text-lg md:text-3xl mt-6 font-[Pacifico]"
          >
            Baked with Love, Crafted with Passion
          </h3>

          <h2
            data-aos="fade-up"
            data-aos-delay="900"
            className="text-white text-sm md:text-lg mt-6 leading-7 md:leading-8 max-w-2xl"
          >
            From artisan breads to show-stopping wedding cakes, every creation
            is handmade using the finest ingredients and time-honoured recipes.
          </h2>

          <button
            data-aos="fade-up"
            data-aos-delay="1100"
            className="mt-10 px-8 py-3 mb-4 text-lg border-2 border-white text-white rounded-full hover:bg-[#fac97b] hover:text-black transition duration-700"
          >
            <a href="#menu">Explore Our Menu</a>
          </button>

          <button
            data-aos="fade-up"
            data-aos-delay="1200"
            className="px-8 py-3 text-lg bg-[#f4ba5d] border border-[#b2a38a] rounded-full hover:bg-transparent hover:text-white hover:border-white transition duration-700"
          >
            <a href="#cake">Order Cake Now</a>
          </button>

        </div>
      </div>

      <Cake />
      <Menu />
      <Story />
      <Test />
      <Cont />
      <Footer />
    </>
  );
}

export default Home;