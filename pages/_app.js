import "../styles/globals.css";
import { CartProvider } from "../context/CartContext";
import ScrollToTop from "../components/ScrollToTop";

export default function App({ Component, pageProps }) {
  return (
    <>
    <CartProvider>
      <Component {...pageProps} />
    </CartProvider>
          <ScrollToTop />
          </>
  );
}
