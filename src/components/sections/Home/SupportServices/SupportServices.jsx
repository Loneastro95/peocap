import Card from "../../../ui/Card/Card";
import "../../../../styles/sections/home/support-services.css";

function SupportServices() {
  return (
    <li className="timeline-item timeline-item--left step-support-services">
      <Card className="timeline-card">
        <h3>Support Services</h3>
        <p>
          A compulsory business development support programme through planning, monitoring and
          evaluation. Optional and discounted support services &mdash; such as office admin,
          bookkeeping, branding, HR, and coaching &mdash; tailored to your needs.
        </p>
      </Card>
      <span className="timeline-connector" aria-hidden="true" />
      <span className="timeline-marker" aria-hidden="true">
        5
      </span>
    </li>
  );
}

export default SupportServices;
