import Button from "../../../ui/Button/Button";
import "../../../../styles/sections/home/exit.css";

function Exit() {
  return (
    <li className="process-step step-exit">
      <span className="process-step-index" aria-hidden="true">
        6
      </span>
      <div>
        <h3>The Exit</h3>
        <p>
          After a minimum period of 12 months, and once all funding is repaid, we sell our equity
          back to the initial shareholders (based on the valuation of your business), and our
          director representative resigns from the business.
        </p>
        <Button to="/who-we-are" variant="outline">
          Read More
        </Button>
      </div>
    </li>
  );
}

export default Exit;
