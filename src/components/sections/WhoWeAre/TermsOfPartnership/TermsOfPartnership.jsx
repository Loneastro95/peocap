import Container from "../../../ui/Container/Container";
import SectionHeading from "../../../ui/SectionHeading/SectionHeading";
import Card from "../../../ui/Card/Card";
import Button from "../../../ui/Button/Button";
import "../../../../styles/sections/who-we-are/terms-of-partnership.css";

const TERMS = [
  {
    title: "Equity Security",
    text: "Temporary equity as security during the partnership, with potential acquisition offers for businesses demonstrating exceptional growth.",
  },
  {
    title: "Bank Representation",
    text: "PeoCap appoints a temporary representative as the main signatory of an operational bank account for client payments and expenses.",
  },
  {
    title: "Profit Sharing",
    text: "Flexible and affordable profit-sharing — for example, a 35% share of profits.",
  },
];

function TermsOfPartnership() {
  return (
    <section className="section section--ink">
      <Container>
        <SectionHeading
          eyebrow="Terms of Partnership"
          title="Our partnerships are guided by clear terms to ensure mutual success"
          center
        />
        <div className="grid grid--3">
          {TERMS.map((term) => (
            <Card key={term.title} className="terms-card">
              <h3>{term.title}</h3>
              <p>{term.text}</p>
            </Card>
          ))}
        </div>
        <div className="text-center terms-cta">
          <Button to="/apply-today" variant="primary">
            Apply Now
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default TermsOfPartnership;
