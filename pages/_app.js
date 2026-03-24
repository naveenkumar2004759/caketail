import "../styles/globals.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { CartProvider } from "../context/CartContext";
import ScrollToTop from "../components/ScrollToTop";

export default function App({ Component, pageProps }) {
   useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);
  return (
    <>
    <CartProvider>
      <div className="overflow-x-hidden">
      <Component {...pageProps} />
      </div>
    </CartProvider>
          <ScrollToTop />
          </>
  );
}