import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Directory from "./components/Directory";
import Leasing from "./components/Leasing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-editorial-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Directory />
        <Leasing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
