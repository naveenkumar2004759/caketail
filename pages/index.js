import React from 'react'
import Head from 'next/head'               // ← import Head
import styles from '@/styles/index.module.css'
import Header from '@/components/Header'
import Cake from '@/components/Cake'
import Story from '@/components/Story'
import Menu from '@/components/Menu'
import { Feather } from 'lucide-react'
import Footer from '@/components/Footer'
import Cont from '@/components/Cont'
import Test from '@/components/Test'

function Home() {                          // ↑ capitalised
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
      <section id="home" />
      <div className={styles.hero}>
        <p
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Welcome To
        </p>

        <h1
         data-aos="fade-up"
         data-aos-delay="500"
        >
          Sweet Delights
        </h1>


        <h3
        data-aos="fade-up"
        data-aos-delay="700"
        >

        Baked with Love, Crafted with Passion
      </h3>

        <h2 
        data-aos="fade-up"
        data-aos-delay="900"
        >

          From artisan breads to show-stopping wedding cakes, every creation
          is <br/>handmade using the finest ingredients and time‑honoured recipes.
        </h2>
        
        <img src="/backey.png" alt="backery image" width="100%" height="99%" />
        
        <button
         data-aos="fade-up"
        data-aos-delay="50"
        >
        <a href="#menu" >
        Explore Our Menu
        </a>
        </button>

      </div>
      <button className={styles.order}
      data-aos="fade-up"
      data-aos-delay="100"
       >
        <a href="#cake">
        Order Cake Now</a>
      </button>
      
      <Cake />
      <Menu />
      <Story />
      <Test />
      <Cont />
      <Footer />
    </>
  )
}

export default Home