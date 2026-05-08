import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Stats from "../components/Stats";
import Experience from "../components/Experience";
import Loader from "../components/Loader";
import CustomCursor from "../components/CustomCursor";
import SmoothScroll from "../components/SmoothScroll";
import ScrollProgress from "../components/ScrollProgress";
import Reveal from "../components/Reveal";
import CodingProfiles from "../components/CodingProfiles";
const Home = () => {

  return (

    <main className="relative overflow-hidden">

      <Loader />

      <SmoothScroll />

      <CustomCursor />

      <ScrollProgress />

      <Navbar />

      <Hero />

      <Reveal>
        <Stats />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <About />
      </Reveal>

      <Reveal>
        <Skills />
      </Reveal>

      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <CodingProfiles />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>

    </main>

  );
};

export default Home;