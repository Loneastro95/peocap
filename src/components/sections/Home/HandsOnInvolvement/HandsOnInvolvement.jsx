import Card from "../../../ui/Card/Card";
import "../../../../styles/sections/home/hands-on-involvement.css";

function HandsOnInvolvement() {
  return (
    <li className="timeline-item timeline-item--right step-hands-on">
      <Card className="timeline-card">
        <h3>Hands-on Involvement</h3>
        <p>
          Our director representative is appointed in your business and works with you as an
          accountability partner (to improve performance) and a co-signatory &mdash; or main
          signatory, based on credit rating &mdash; of the bank account/s used by clients to pay.
        </p>
      </Card>
      <span className="timeline-connector" aria-hidden="true" />
      <span className="timeline-marker" aria-hidden="true">
        2
      </span>
    </li>
  );
}

export default HandsOnInvolvement;
