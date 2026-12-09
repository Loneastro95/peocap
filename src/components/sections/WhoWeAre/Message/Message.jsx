import Container from "../../../ui/Container/Container";
import mphoHeadshot from "../../../../assets/images/mpho-tsheole-headshot.png";
import "../../../../styles/sections/who-we-are/message.css";

function Message() {
  return (
    <section className="section">
      <Container className="split">
        <div>
          <span className="eyebrow">Message</span>
          <h2>A Letter From Our Managing Director</h2>
          <p>Dear Partners and Stakeholders,</p>
          <p>
            It is with great enthusiasm that I welcome you to PeoCap, a trusted growth partner
            for B2B MSMEs. At PeoCap, we believe in empowering businesses to achieve their full
            potential by providing tailored funding solutions, equity partnerships, and robust
            support services.
          </p>
          <p>
            Our mission is clear: to enable your business to thrive, ensuring sustainable growth
            and access to institutional funding within 12 months. Through our hands-on approach
            &mdash; including strategic collaboration, business development, and financial
            support &mdash; we strive to create win-win solutions for every entrepreneur we work
            with.
          </p>
          <p>
            Together, we will break barriers, unlock new opportunities, and build resilient
            businesses that stand the test of time. I look forward to being part of your success
            journey.
          </p>
          <p>Let&rsquo;s build the future of business, together.</p>
          <p className="message-signoff">
            Warm regards,
            <br />
            <strong>Mpho Tsheole</strong>
            <br />
            Managing Director
          </p>
        </div>
        <div className="round-photo message-photo">
          <img src={mphoHeadshot} alt="Mpho Tsheole, Managing Director of PeoCap" width="600" height="600" />
        </div>
      </Container>
    </section>
  );
}

export default Message;
