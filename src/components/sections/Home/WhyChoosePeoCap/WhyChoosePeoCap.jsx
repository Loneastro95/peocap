import Container from "../../../ui/Container/Container";
import SectionHeading from "../../../ui/SectionHeading/SectionHeading";
import Card, { CardIcon } from "../../../ui/Card/Card";
import Icon from "../../../ui/Icon/Icon";
import boardroomImage from "../../../../assets/images/boardroom-office-stock.jpg";
import "../../../../styles/sections/home/why-choose-peocap.css";

const REASONS = [
  {
    icon: "dollar",
    title: "Tailored Funding Solutions",
    text: "At PeoCap, we offer customised funding solutions to meet your business needs. Our flexible and innovative approach ensures that you have the support you need to drive sustainable growth and success.",
  },
  {
    icon: "users",
    title: "Strategic Business Support",
    text: "Gain access to strategic support and expert guidance to capitalise on broader opportunities. Our team is dedicated to providing the mentorship and resources necessary for your business to thrive in a competitive market.",
  },
  {
    icon: "user",
    title: "Access to Industry Experts",
    text: "Connect with industry professionals and mentors who bring valuable experience and insights to the table. Leverage their knowledge to make informed decisions and steer your business towards long-term profitability.",
  },
];

function WhyChoosePeoCap() {
  return (
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Why PeoCap" title="Why Choose PeoCap?" center />
        <div className="grid grid--3">
          {REASONS.map((reason) => (
            <Card key={reason.title}>
              <CardIcon>
                <Icon name={reason.icon} size={28} />
              </CardIcon>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </Card>
          ))}
        </div>
        <div className="media-frame why-choose-media">
          <img
            src={boardroomImage}
            alt="Empty modern boardroom with a conference table, representing PeoCap's strategic business support"
            width="1600"
            height="1199"
            loading="lazy"
          />
        </div>
      </Container>
    </section>
  );
}

export default WhyChoosePeoCap;
