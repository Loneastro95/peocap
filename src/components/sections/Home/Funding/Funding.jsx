import Card from "../../../ui/Card/Card";
import "../../../../styles/sections/home/funding.css";

function Funding() {
  return (
    <li className="timeline-item timeline-item--left step-funding">
      <Card className="timeline-card">
        <h3>Funding</h3>
        <p>
          We fund between R10k&ndash;R250k per application (e.g. a purchase order), with the
          potential of increasing to R1m based on your growth. To ensure mutual success, we share
          in the profits generated from the PO we funded &mdash; 65% for you and 35% for us.
        </p>
      </Card>
      <span className="timeline-connector" aria-hidden="true" />
      <span className="timeline-marker" aria-hidden="true">
        1
      </span>
    </li>
  );
}

export default Funding;
