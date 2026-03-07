import React from 'react'
import styles from '@/styles/index.module.css'
import Header from '@/components/Header'
import Cake from '@/components/Cake'
import Story from '@/components/Story'
import Menu from '@/components/Menu'
import { Feather } from 'lucide-react'
import Footer from '@/components/Footer'
import Cont from '@/components/Cont'
import Test from '@/components/Test'
function index() {
  return (
    <>
    <Header/>
    <title>Sweet Delights Bakery</title>
    <section id="home" />
      <div className={styles.hero}>
        <link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet"/>
        
        <p>Welcome To</p>
        <h1>Sweet Delights</h1>
        <h3>Baked with Love, Crafted with Passion</h3>
        <h2>From artisan breads to show-stopping wedding cakes, every creation is  handmade using the finest ingredients and time-honored recipes. </h2>
       
        <img src="/backey.png" alt="backery image" width="100%" height="99%" />
        <button>Explore Our Menu</button>
      </div>
      
        <button className={styles.order}>Order  Cake Now</button> 
     <Cake/>
       <Menu/>
       <Story/>
       <Test />
       <Cont />
      <Footer/>
   
    </>
  )
}

export default index