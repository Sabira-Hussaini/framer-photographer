import { useState, useEffect } from "react";
import Preloader from "./components/preloader/Preloader";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import BlurText from "./components/BlurText";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import AnimatedImage from "./components/AnimatedImage";
import Portfolio from "./components/Portfolio";
import Testimonial from "./components/Testimonial";
import Blog from "./components/Blog";
import FAQSection from "./components/FAQSection";
import Photography from "./components/Photography";
import Footer from "./components/Footer";


function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div>
     <Hero />
      <Navbar/>
     <Gallery/>
     <BlurText/>
     <Services/>
     <AnimatedImage/>
     <Portfolio/>
     <Testimonial/>
     <Blog/>
     <FAQSection/>
     <Photography/>
     <Footer/>
    </div>
  );
}

export default App;
