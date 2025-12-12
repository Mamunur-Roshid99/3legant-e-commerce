import React, { useEffect } from "react";
import Hero from "./Hero";
import About from "./About";
import ContactSection from "./ContactSection";
import ContactFooter from "./ContactFooter";

const ContactUs = () => {

   useEffect(() => {
     setTimeout(() => {
       window.scrollTo({
         top: 0,
         behavior: "smooth",
       });
     }, 100);
   }, []);

  return (
    <div className="bg-(--primary)">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24 space-y-20">
        <Hero />
        <About />
        <ContactSection />
      </div>
        <ContactFooter />
    </div>
  );
};

export default ContactUs;
