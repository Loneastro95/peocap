import Container from "../../../ui/Container/Container";
import Button from "../../../ui/Button/Button";
import "../../../../styles/sections/home/join-success.css";

function JoinSuccess({ href }) {
  return (
    <section className="cta-band">
      <Container>
        <h2>Join The Success!</h2>
        {href ? (
          <Button variant="light" href={href} target="_blank" rel="noopener noreferrer">
            Apply Now
          </Button>
        ) : (
          <Button variant="light" to="/apply-today">
            Apply Now
          </Button>
        )}
      </Container>
    </section>
  );
}

export default JoinSuccess;
