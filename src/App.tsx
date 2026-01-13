import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Competitions } from "./components/Competitions";
import { MunCommittees } from "./components/MunCommittees";
import { WhyNydc } from "./components/WhyNydc";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Competitions />
      <MunCommittees />
      <WhyNydc />
      <Footer />
    </div>
  );
}
