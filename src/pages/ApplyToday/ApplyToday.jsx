import { useEffect } from "react";
import PageBanner from "../../components/layout/PageBanner/PageBanner";
import ApplyForm, { APPLY_FORM_URL } from "../../components/sections/ApplyToday/ApplyForm/ApplyForm";
import JoinSuccess from "../../components/sections/Home/JoinSuccess/JoinSuccess";
import applyTodayBanner from "../../assets/images/apply-today-team-photo.webp";

function ApplyToday() {
  useEffect(() => {
    document.title = "Apply Today | PeoCap";
  }, []);

  return (
    <main id="main">
      <PageBanner
        image={applyTodayBanner}
        imageAlt="The PeoCap and OBPI Incubator team standing together outside their offices"
        title="Apply Today!"
        description="PeoCap partners with businesses by funding purchase orders or invoices, enabling them to meet their operational needs while sharing in their success."
      />
      <ApplyForm />
      <JoinSuccess href={APPLY_FORM_URL} />
    </main>
  );
}

export default ApplyToday;
