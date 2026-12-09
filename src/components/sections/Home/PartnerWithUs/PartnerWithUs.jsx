import Container from "../../../ui/Container/Container";
import Button from "../../../ui/Button/Button";
import coalMiningImage from "../../../../assets/images/coal-mining-aerial.jpg";
import "../../../../styles/sections/home/partner-with-us.css";

function PartnerWithUs() {
  return (
    <section className="section section--ink">
      <Container className="split">
        <div>
          <span className="eyebrow">For Investors &amp; Partners</span>
          <h2>Partner With Us</h2>
          <p>
            At PeoCap, we provide you with the opportunity to make a meaningful difference while
            achieving excellent returns. By funding MSMEs through our innovative model,
            you&rsquo;ll empower businesses, create jobs, and drive economic transformation in
            underserved communities.
          </p>
          <Button to="/who-we-are" variant="primary">
            Explore More
          </Button>
        </div>
        <div className="media-frame">
          <img
            src={coalMiningImage}
            alt="Aerial view of mining equipment at work, representing the mining and mining-related B2B sectors PeoCap serves"
            width="1600"
            height="1067"
            loading="lazy"
          />
        </div>
      </Container>
    </section>
  );
}

export default PartnerWithUs;
