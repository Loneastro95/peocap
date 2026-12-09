import Container from "../../../ui/Container/Container";
import SectionHeading from "../../../ui/SectionHeading/SectionHeading";
import "../../../../styles/sections/home/testimonials.css";

const TESTIMONIALS = [
  "PeoCap's financial and non-financial services elevated our operations. From funding to mentoring, they have been instrumental in turning our startup into a thriving business. We couldn't have done it without them.",
  "Partnering with PeoCap transformed our mining services business. Their funding and strategic support helped us secure and deliver on larger contracts, and their team's expertise was invaluable for our growth.",
  "Thanks to PeoCap, we scaled our B2B operations and built a solid track record. Their equity investment and expert guidance made all the difference in securing more clients in the mining sector.",
  "PeoCap isn't just a funding partner — they're a growth partner. Their hands-on approach and partnership mindset helped us navigate challenges and unlock new opportunities in our industry.",
];

function Testimonials() {
  return (
    <section className="section section--alt">
      <Container>
        <SectionHeading eyebrow="What Clients Say" title="PeoCap's Testimonials" center />
        <div className="grid grid--2">
          {TESTIMONIALS.map((quote) => (
            <blockquote className="testimonial-card" key={quote.slice(0, 24)}>
              <p>{quote}</p>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;
