import { useEffect } from "react";
import Container from "../../components/ui/Container/Container";
import TeamIntro from "../../components/sections/OurTeam/TeamIntro/TeamIntro";
import TeamGrid from "../../components/sections/OurTeam/TeamGrid/TeamGrid";
import JoinSuccess from "../../components/sections/Home/JoinSuccess/JoinSuccess";

function OurTeam() {
  useEffect(() => {
    document.title = "Our Team | PeoCap";
  }, []);

  return (
    <main id="main">
      <section className="section section--tight-top">
        <Container>
          <TeamIntro />
          <TeamGrid />
        </Container>
      </section>
      <JoinSuccess />
    </main>
  );
}

export default OurTeam;
