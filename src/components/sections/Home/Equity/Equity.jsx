import Card from "../../../ui/Card/Card";
import "../../../../styles/sections/home/equity.css";

function Equity() {
  return (
    <li className="timeline-item timeline-item--left step-equity">
      <Card className="timeline-card">
        <h3>Equity</h3>
        <p>
          We make an additional capital injection to acquire between 20%&ndash;40% (based on the
          valuation of your business) to ensure a win-win collaboration that helps scale your
          business.
        </p>
      </Card>
      <span className="timeline-connector" aria-hidden="true" />
      <span className="timeline-marker" aria-hidden="true">
        3
      </span>
    </li>
  );
}

export default Equity;
