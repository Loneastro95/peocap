import { useEffect } from "react";
import Hero from "../../components/sections/Home/Hero/Hero";
import WhyChoosePeoCap from "../../components/sections/Home/WhyChoosePeoCap/WhyChoosePeoCap";
import AboutPeoCap from "../../components/sections/Home/AboutPeoCap/AboutPeoCap";
import Services from "../../components/sections/Home/Services/Services";
import PartnerWithUs from "../../components/sections/Home/PartnerWithUs/PartnerWithUs";
import Partners from "../../components/sections/Home/Partners/Partners";
import Testimonials from "../../components/sections/Home/Testimonials/Testimonials";
import JoinSuccess from "../../components/sections/Home/JoinSuccess/JoinSuccess";

function Home() {
  useEffect(() => {
    document.title = "Home | PeoCap — Your Trusted Growth Partner";
  }, []);

  return (
    <main id="main">
      <Hero />
      <WhyChoosePeoCap />
      <AboutPeoCap />
      <Services />
      <PartnerWithUs />
      <Partners />
      <Testimonials />
      <JoinSuccess />
    </main>
  );
}

export default Home;
