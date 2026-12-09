import Container from "../../../ui/Container/Container";
import SectionHeading from "../../../ui/SectionHeading/SectionHeading";
import "../../../../styles/sections/who-we-are/company-overview.css";

function CompanyOverview() {
  return (
    <section className="section section--alt">
      <Container>
        <SectionHeading eyebrow="Company Overview" title="About PeoCap" center />
        <div className="overview-text">
          <p>
            PeoCap is your dedicated growth partner, empowering Micro, Small and Medium
            Enterprises (MSMEs) and startups, particularly those operating in B2B sectors such as
            mining and mining-related services.
          </p>
          <p>
            We invest in your business by purchasing equity based on your valuation and
            amplifying its value through a combination of financial and non-financial services.
          </p>
          <p>
            With the support of our experienced stakeholders and strategic partnerships, we
            ensure your business thrives, paving the way for sustainable growth and long-term
            success. Together, we build strong foundations that unlock access to broader funding
            opportunities and drive significant business impact.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default CompanyOverview;
