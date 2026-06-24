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
import { WaveDarkToLight, WaveLightToDark } from "./components/Waves";

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "#030B10" }}>
      <CursorGlow />
      <Header />
      <Hero />
      <Approach />
      <WaveDarkToLight />
      <Clients />
      <Services />
      <WaveLightToDark />
      <CaseStudies />
      <Stats />
      <WaveDarkToLight />
      <Ecosystem />
      <Sectors />
      <WaveLightToDark />
      <Team />
      <WaveDarkToLight />
      <Engagement />
      <WaveLightToDark />
      <Contact />
      <Footer />
    </div>
  );
}
