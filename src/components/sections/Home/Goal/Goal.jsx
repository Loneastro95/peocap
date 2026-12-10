import Card from "../../../ui/Card/Card";
import "../../../../styles/sections/home/goal.css";

function Goal() {
  return (
    <li className="timeline-item timeline-item--right step-goal">
      <Card className="timeline-card">
        <h3>The Goal</h3>
        <p>
          We work together to enable your business, within 12 months, to access institutional
          funding &mdash; e.g. banks, government, developmental funding, venture capital, and
          more.
        </p>
      </Card>
      <span className="timeline-connector" aria-hidden="true" />
      <span className="timeline-marker" aria-hidden="true">
        4
      </span>
    </li>
  );
}

export default Goal;
