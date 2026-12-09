import { Link } from "react-router-dom";
import Container from "../../../ui/Container/Container";
import Button from "../../../ui/Button/Button";
import Icon from "../../../ui/Icon/Icon";
import "../../../../styles/sections/apply-today/apply-form.css";

const APPLY_FORM_URL = "https://forms.gle/nrkEechp3qFE1qos9";

function ApplyForm() {
  return (
    <section className="section">
      <Container className="text-center apply-form-intro">
        <span className="eyebrow">Let&rsquo;s Work Together</span>
        <h2>Ready to grow with PeoCap?</h2>
        <p>Complete the form below to start your application process.</p>
        <Button variant="primary" href={APPLY_FORM_URL} target="_blank" rel="noopener noreferrer">
          Click Here to Apply Today
          <Icon name="external-link" size={18} />
        </Button>
        <p className="apply-form-note">
          This opens PeoCap&rsquo;s official application form (Google Forms) in a new tab. Prefer
          to speak to us first? <Link to="/contact" className="apply-form-link">Get in touch</Link>.
        </p>
      </Container>
    </section>
  );
}

export { APPLY_FORM_URL };
export default ApplyForm;
