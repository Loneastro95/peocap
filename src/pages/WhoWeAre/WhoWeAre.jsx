import { useEffect } from "react";
import PageBanner from "../../components/layout/PageBanner/PageBanner";
import Message from "../../components/sections/WhoWeAre/Message/Message";
import CompanyOverview from "../../components/sections/WhoWeAre/CompanyOverview/CompanyOverview";
import MissionVision from "../../components/sections/WhoWeAre/MissionVision/MissionVision";
import Values from "../../components/sections/WhoWeAre/Values/Values";
import Approach from "../../components/sections/WhoWeAre/Approach/Approach";
import TermsOfPartnership from "../../components/sections/WhoWeAre/TermsOfPartnership/TermsOfPartnership";
import JoinSuccess from "../../components/sections/Home/JoinSuccess/JoinSuccess";
import whoWeAreBanner from "../../assets/images/who-we-are-banner.jpg";

function WhoWeAre() {
  useEffect(() => {
    document.title = "Who We Are | PeoCap";
  }, []);

  return (
    <main id="main">
      <PageBanner
        image={whoWeAreBanner}
        title="Welcome"
        description="Your dedicated growth partner for B2B MSMEs."
      />
      <Message />
      <CompanyOverview />
      <MissionVision />
      <Values />
      <Approach />
      <TermsOfPartnership />
      <JoinSuccess />
    </main>
  );
}

export default WhoWeAre;
