import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/layout/Footer/Footer";
import RouteFocusManager from "./components/layout/RouteFocusManager/RouteFocusManager";
import Loader from "./components/ui/Loader/Loader";

const Home = lazy(() => import("./pages/Home/Home"));
const WhoWeAre = lazy(() => import("./pages/WhoWeAre/WhoWeAre"));
const ApplyToday = lazy(() => import("./pages/ApplyToday/ApplyToday"));
const OurTeam = lazy(() => import("./pages/OurTeam/OurTeam"));
const Contact = lazy(() => import("./pages/Contact/Contact"));

function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <RouteFocusManager />
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/apply-today" element={<ApplyToday />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
