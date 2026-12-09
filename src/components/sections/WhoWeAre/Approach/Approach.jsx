import Container from "../../../ui/Container/Container";
import SectionHeading from "../../../ui/SectionHeading/SectionHeading";
import "../../../../styles/sections/who-we-are/approach.css";

const STEPS = [
  {
    title: "Screening Requirements",
    items: [
      "Proof of company registration and growth potential motivation.",
      "Submission of purchase orders, invoices, and proof of timely payments.",
      "Detailed project cost analysis and past project references.",
    ],
  },
  {
    title: "Application Completion",
    items: [
      "Detailed business plans, expense verification, and compliance checks.",
      "Comprehensive supporting documents such as CIPC and SARS compliance records, bank statements, and director resolutions.",
    ],
  },
  {
    title: "Get Funded",
    items: ["Once partnership is in place and funding is approved, you will get funded within 24 hours."],
  },
];

function Approach() {
  return (
    <section className="section">
      <Container>
        <SectionHeading
          eyebrow="Our Approach"
          title="How The Screening Process Works"
          description="PeoCap's support begins with an initial screening process to ensure alignment with our growth-driven goals. The process includes:"
          center
        />
        <div className="approach-grid">
          {STEPS.map((step) => (
            <article className="approach-card" key={step.title}>
              <h3>{step.title}</h3>
              <ul>
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Approach;
