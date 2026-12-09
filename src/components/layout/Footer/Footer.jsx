import logo from "../../../assets/images/logo-mark-circle.png";
import Icon from "../../ui/Icon/Icon";
import "../../../styles/layout/footer.css";

const BRANCHES = [
  { label: "Main Office", address: "219 Beyers Naude Drive, Rustenburg" },
  { label: "Mogwase Branch", address: "Stand 43, Bodirelo Industrial Estate" },
  { label: "Pretoria Branch", address: "6 Glenwood Road, Lynnwood" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <img src={logo} alt="" width="40" height="40" />
            <span>PeoCap</span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.7)" }}>
            Your trusted growth partner for B2B MSMEs — funding, equity partnership, and hands-on
            support.
          </p>
        </div>

        <div>
          <h3>Info</h3>
          <div className="footer-contact-item">
            <Icon name="phone" size={20} />
            <div>
              <a href="tel:+27140040007">+27 14 004 0007</a> /{" "}
              <a href="tel:+27663001807">+27 66 300 1807</a>
              <br />
              <a href="tel:+27766425273">+27 76 642 5273</a>
            </div>
          </div>
          <div className="footer-contact-item">
            <Icon name="mail" size={20} />
            <a href="mailto:admin@peocap.co.za">admin@peocap.co.za</a>
          </div>
        </div>

        <div>
          <h3>Address</h3>
          <div className="branch-list">
            {BRANCHES.map((branch) => (
              <div key={branch.label}>
                <strong style={{ color: "#fff" }}>{branch.label}</strong>
                <br />
                {branch.address}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; 2024 PeoCap. All rights reserved.</span>
        <span>Rustenburg &middot; Mogwase &middot; Pretoria, South Africa</span>
      </div>
    </footer>
  );
}

export default Footer;
