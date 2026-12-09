import Container from "../../../ui/Container/Container";
import SectionHeading from "../../../ui/SectionHeading/SectionHeading";
import Funding from "../Funding/Funding";
import HandsOnInvolvement from "../HandsOnInvolvement/HandsOnInvolvement";
import Equity from "../Equity/Equity";
import Goal from "../Goal/Goal";
import SupportServices from "../SupportServices/SupportServices";
import Exit from "../Exit/Exit";
import "../../../../styles/sections/home/services.css";

function Services() {
  return (
    <section className="section">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="Our Services"
          description="PeoCap partners with businesses by funding purchase orders or invoices, enabling them to meet their operational needs while sharing in their success."
        />
        <ol className="process-list">
          <Funding />
          <HandsOnInvolvement />
          <Equity />
          <Goal />
          <SupportServices />
          <Exit />
        </ol>
      </Container>
    </section>
  );
}

export default Services;
