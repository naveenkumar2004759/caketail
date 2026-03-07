import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  // Scroll to top when route changes
  useEffect(() => {
    const handleRouteChange = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  // Show button after scrolling down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Button click scroll
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!show) return null;

  return (
    <button
      onClick={scrollTop}
      className="fixed bottom-6 right-6 bg-[#D4845A] text-white p-3 rounded-full shadow-lg hover:scale-110 transition"
    >
      <ArrowUp size={20} />
    </button>
  );
}