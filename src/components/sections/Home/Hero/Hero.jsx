import Container from "../../../ui/Container/Container";
import Button from "../../../ui/Button/Button";
import logo from "../../../../assets/images/logo-mark-circle.png";
import "../../../../styles/sections/home/hero.css";

function Hero() {
  return (
    <section className="hero">
      <Container className="hero-inner">
        <img className="hero-logo" src={logo} alt="" width="72" height="72" />
        <h1>Welcome to PeoCap - Empowering Micro, Small and Medium Enterprises</h1>
        <p className="hero-quote">
          &ldquo;You grow quicker &amp; make more in your pocket with PeoCap than alone.&rdquo;
        </p>
        <Button to="/who-we-are" variant="primary">
          Get Started
        </Button>
      </Container>
    </section>
  );
}

export default Hero;
