import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LoveStory from "./components/LoveStory";
import Events from "./components/Events";
import Gallery from "./components/Gallery";
import Countdown from "./components/Countdown";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LoveStory />
      <Events />
      <Gallery />
      <Countdown />
      <RSVP />
      <Footer />
    </main>
  );
}
