import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../../assets/images/logo-mark-circle.png";
import Button from "../../ui/Button/Button";
import "../../../styles/layout/navbar.css";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Who We Are", to: "/who-we-are" },
  { label: "Apply Today", to: "/apply-today" },
  { label: "Our Team", to: "/our-team" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="site-header">
      <div className="container nav">
        <NavLink to="/" className="brand" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="PeoCap logo" width="48" height="48" />
          <span className="brand-name">PeoCap</span>
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls="nav-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="nav-toggle-icon" />
        </button>

        <div className={`nav-menu ${isOpen ? "is-open" : ""}`} id="nav-menu">
          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === "/"} onClick={() => setIsOpen(false)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav-cta">
            <Button to="/apply-today" variant="primary" onClick={() => setIsOpen(false)}>
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
