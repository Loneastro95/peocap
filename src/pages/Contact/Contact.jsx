import { useEffect } from "react";
import Container from "../../components/ui/Container/Container";
import ContactIntro from "../../components/sections/Contact/ContactIntro/ContactIntro";
import ContactForm from "../../components/sections/Contact/ContactForm/ContactForm";
import SupportTeam from "../../components/sections/Contact/SupportTeam/SupportTeam";
import JoinSuccess from "../../components/sections/Home/JoinSuccess/JoinSuccess";

function Contact() {
  useEffect(() => {
    document.title = "Contact | PeoCap";
  }, []);

  return (
    <main id="main">
      <section className="section section--tight-top">
        <Container>
          <ContactIntro />
          <ContactForm />
        </Container>
      </section>
      <SupportTeam />
      <JoinSuccess />
    </main>
  );
}

export default Contact;
