import Container from "../../../ui/Container/Container";
import SectionHeading from "../../../ui/SectionHeading/SectionHeading";
import obpi from "../../../../assets/images/partner-logo-obpi-incubator.png";
import lekoa from "../../../../assets/images/partner-logo-lekoa-technologies.png";
import m2c from "../../../../assets/images/partner-logo-m2c-consulting.png";
import liveWell from "../../../../assets/images/partner-logo-live-well-group.png";
import obp from "../../../../assets/images/partner-logo-obp-investments.png";
import "../../../../styles/sections/home/partners.css";

const PARTNERS = [
  { src: obpi, alt: "OBPI Incubator (NPC)" },
  { src: lekoa, alt: "Lekoa Technologies" },
  { src: m2c, alt: "M2C Consulting Inc." },
  { src: liveWell, alt: "Live Well Group" },
  { src: obp, alt: "OBP Investments — Localising Procurement & Growing SMMEs" },
];

function Partners() {
  return (
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Working Together" title="Our Partners" center />
        <div className="partners-strip">
          {PARTNERS.map((partner) => (
            <img key={partner.alt} src={partner.src} alt={partner.alt} loading="lazy" />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Partners;
