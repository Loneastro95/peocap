import Container from "../../../ui/Container/Container";
import Button from "../../../ui/Button/Button";
import leaf1 from "../../../../assets/images/leaf-illustration-1.png";
import leaf2 from "../../../../assets/images/leaf-illustration-2.png";
import "../../../../styles/sections/home/about-peocap.css";

function AboutPeoCap() {
  return (
    <section className="section section--alt">
      <Container className="split">
        <div className="about-visual">
          <img className="about-leaf about-leaf--1" src={leaf1} alt="" width="800" height="800" loading="lazy" />
          <img className="about-leaf about-leaf--2" src={leaf2} alt="" width="800" height="800" loading="lazy" />
          <blockquote className="about-quote">
            <p>
              &ldquo;Together, we will break barriers, unlock new opportunities, and build
              resilient businesses that stand the test of time.&rdquo;
            </p>
          </blockquote>
        </div>
        <div>
          <span className="eyebrow">About Us</span>
          <h2>About PeoCap</h2>
          <p>
            PeoCap is your dedicated growth partner, empowering Micro, Small and Medium
            Enterprises (MSMEs) and startups, particularly those operating in B2B sectors such as
            mining and mining-related services.
          </p>
          <p>
            We invest in your business by purchasing equity based on your valuation and
            amplifying its value through a combination of financial and non-financial services.
          </p>
          <Button to="/who-we-are" variant="outline">
            Learn more about us
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default AboutPeoCap;
