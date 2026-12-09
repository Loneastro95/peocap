import Container from "../../../ui/Container/Container";
import SectionHeading from "../../../ui/SectionHeading/SectionHeading";
import Card, { CardIcon } from "../../../ui/Card/Card";
import Icon from "../../../ui/Icon/Icon";
import "../../../../styles/sections/who-we-are/values.css";

const VALUES = [
  {
    icon: "shield",
    title: "Integrity",
    text: "Transparency and ethical practices are at the core of everything we do, ensuring trust and fairness in all partnerships.",
  },
  {
    icon: "users",
    title: "Partnership",
    text: "We believe in building lasting relationships with our clients, fostering mutual trust and shared success.",
  },
  {
    icon: "dollar",
    title: "Empowerment",
    text: "We are committed to empowering SMEs with resources, guidance, and opportunities to achieve sustainable growth.",
  },
];

function Values() {
  return (
    <section className="section section--alt">
      <Container>
        <SectionHeading eyebrow="Driving Force" title="Our Values" center />
        <div className="grid grid--3">
          {VALUES.map((value) => (
            <Card key={value.title} className="value-card">
              <CardIcon>
                <Icon name={value.icon} size={28} />
              </CardIcon>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Values;
