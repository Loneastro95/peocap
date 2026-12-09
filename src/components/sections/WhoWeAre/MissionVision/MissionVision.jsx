import Container from "../../../ui/Container/Container";
import Card from "../../../ui/Card/Card";

function MissionVision() {
  return (
    <section className="section">
      <Container className="grid grid--2">
        <Card>
          <h3>Our Mission</h3>
          <p>
            To empower small and medium enterprises with innovative funding solutions and
            strategic support, fostering sustainable growth, profitability, and access to broader
            opportunities.
          </p>
        </Card>
        <Card>
          <h3>Our Vision</h3>
          <p>
            To be the leading growth partner for MSMEs, driving economic empowerment and
            development by enabling businesses to thrive and achieve their full potential.
          </p>
        </Card>
      </Container>
    </section>
  );
}

export default MissionVision;
