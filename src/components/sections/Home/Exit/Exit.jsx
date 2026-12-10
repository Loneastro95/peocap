import Card from "../../../ui/Card/Card";
import Button from "../../../ui/Button/Button";
import "../../../../styles/sections/home/exit.css";

function Exit() {
  return (
    <li className="timeline-item timeline-item--right step-exit">
      <Card className="timeline-card">
        <h3>The Exit</h3>
        <p>
          After a minimum period of 12 months, and once all funding is repaid, we sell our equity
          back to the initial shareholders (based on the valuation of your business), and our
          director representative resigns from the business.
        </p>
        <Button to="/who-we-are" variant="outline">
          Read More
        </Button>
      </Card>
      <span className="timeline-connector" aria-hidden="true" />
      <span className="timeline-marker" aria-hidden="true">
        6
      </span>
    </li>
  );
}

export default Exit;
