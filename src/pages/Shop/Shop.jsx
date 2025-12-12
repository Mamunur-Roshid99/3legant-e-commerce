import React, { useEffect } from "react";
import HeroSection from "../HomePage/HeroSection";
import NewsletterBanner from "./NewsletterBanner";
import Products from "./Products";

const Shop = () => {
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 100);
  }, []);

  return (
    <div>
      <HeroSection />
      <Products />
      <NewsletterBanner />
    </div>
  );
};

export default Shop;
