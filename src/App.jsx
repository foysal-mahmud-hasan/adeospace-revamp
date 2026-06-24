import CursorGlow from "./components/CursorGlow";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Approach from "./components/Approach";
import Clients from "./components/Clients";
import Services from "./components/Services";
import CaseStudies from "./components/CaseStudies";
import Stats from "./components/Stats";
import Ecosystem from "./components/Ecosystem";
import Sectors from "./components/Sectors";
import Team from "./components/Team";
import Engagement from "./components/Engagement";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Wave } from "./components/Waves";

// Section edge colours (the exact gradient endpoints that touch each wave) so
// the dividers blend with zero seam.
const DARK = "#050F14"; // Approach/Stats bottom, CaseStudies/Team top
const NAVY = "#091520"; // Team bottom, Contact top
const LIGHT_F0 = "#F0FAFA"; // Ecosystem top
const LIGHT_E8 = "#E8F7F7"; // Clients top, Engagement top
const LIGHT_E4 = "#E4F5F5"; // Services/Sectors bottom
const LIGHT_E6 = "#E6F5F5"; // Engagement bottom

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "#030B10" }}>
      <CursorGlow />
      <Header />
      <Hero />
      <Approach />
      <Wave top={DARK} bottom={LIGHT_E8} shape="a" />
      <Clients />
      <Services />
      <Wave top={LIGHT_E4} bottom={DARK} shape="b" />
      <CaseStudies />
      <Stats />
      <Wave top={DARK} bottom={LIGHT_F0} shape="a" />
      <Ecosystem />
      <Sectors />
      <Wave top={LIGHT_E4} bottom={DARK} shape="b" />
      <Team />
      <Wave top={NAVY} bottom={LIGHT_E8} shape="a" />
      <Engagement />
      <Wave top={LIGHT_E6} bottom={NAVY} shape="b" />
      <Contact />
      <Footer />
    </div>
  );
}
