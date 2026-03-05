import Hero from "../components/sections/Hero.jsx";
import Carousel from "../components/sections/Carousel.jsx";
import Services from "../components/sections/Services.jsx";
import Products from "../components/sections/Products.jsx";
import Testimonials from "../components/sections/Testimonials.jsx";
import Contact from "../components/sections/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Carousel />
      <Services />
      <Products />
      <Testimonials />
      <Contact />
    </>
  );
}