import useReveal from "./useReveal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
// import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
   useReveal();
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <Contact />
      {/* <CTA /> */}
      <Footer />
    </>
  );
}

export default App;
