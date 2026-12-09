import Container from "../../../ui/Container/Container";
import Icon from "../../../ui/Icon/Icon";
import supportImage from "../../../../assets/images/mining-construction-site.jpg";
import "../../../../styles/sections/contact/support-team.css";

const BRANCHES = [
  { label: "Main Office — Rustenburg", address: "219 Beyers Naude Drive, Rustenburg" },
  { label: "Mogwase Branch", address: "Stand 43, Bodirelo Industrial Estate" },
  { label: "Pretoria Branch", address: "6 Glenwood Road, Lynnwood" },
];

function SupportTeam() {
  return (
    <section className="section section--alt">
      <Container className="split">
        <div className="media-frame">
          <img
            src={supportImage}
            alt="Aerial view of a mining and construction site, reflecting the B2B sectors PeoCap supports"
            width="1600"
            height="1199"
            loading="lazy"
          />
        </div>
        <div>
          <span className="eyebrow">We&rsquo;re Here To Help</span>
          <h2>Connect with Our Support Team</h2>
          <p>
            At PeoCap, we&rsquo;re dedicated to providing top-notch support and guidance to
            address all your queries and concerns. Feel free to reach out to us for any
            assistance. We&rsquo;re here to help you navigate through your financial journey.
          </p>

          <h3 className="branches-heading">Our Branches</h3>
          <div className="branch-list">
            {BRANCHES.map((branch) => (
              <div className="contact-detail" key={branch.label}>
                <span className="contact-detail-icon" aria-hidden="true">
                  <Icon name="location" size={20} />
                </span>
                <div>
                  <h3>{branch.label}</h3>
                  <p>{branch.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default SupportTeam;
