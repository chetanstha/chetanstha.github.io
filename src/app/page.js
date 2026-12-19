import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Research from "./components/Research";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ChatWidget from "./components/chat/ChatWidget";
import CommandPalette from "./components/CommandPalette";
import ScrollProgress from "./components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <CommandPalette />
    </>
  );
}
