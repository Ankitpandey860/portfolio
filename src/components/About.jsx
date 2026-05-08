import { useEffect, useRef } from "react";
import gsap from "gsap";

const About = () => {

  const sectionRef = useRef(null);

  useEffect(() => {

    gsap.from(".about-card", {

      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,

      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      },

    });

  }, []);

  return (

    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen bg-[#070B1A] px-6 md:px-10 py-40 overflow-hidden"
    >

      {/* Glow */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[180px] opacity-20"
        style={{ background: "#00F5FF" }}
      ></div>

      {/* Heading */}
      <div className="mb-24">

        <p className="uppercase tracking-[5px] text-cyan-400 mb-4">
          About Me
        </p>

        <h2 className="text-5xl md:text-7xl font-black leading-tight">

          Building Modern
          <br />
          Digital Experiences.

        </h2>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        <div className="about-card glass hover-glow p-10 rounded-[35px]">

          <h3 className="text-3xl font-black mb-6 text-cyan-400">
            Journey
          </h3>

          <p className="text-zinc-400 text-lg leading-relaxed">

            Started web development early and moved
            toward MERN stack, automation systems,
            DSA and futuristic frontend engineering.

          </p>

        </div>

        <div className="about-card glass hover-glow p-10 rounded-[35px]">

          <h3 className="text-3xl font-black mb-6 text-cyan-400">
            Focus
          </h3>

          <p className="text-zinc-400 text-lg leading-relaxed">

            Building visually impressive and highly
            interactive web applications with strong
            engineering logic and smooth experiences.

          </p>

        </div>

        <div className="about-card glass hover-glow p-10 rounded-[35px]">

          <h3 className="text-3xl font-black mb-6 text-cyan-400">
            DSA
          </h3>

          <p className="text-zinc-400 text-lg leading-relaxed">

            Strong interest in graphs, algorithms,
            optimization problems and scalable systems.

          </p>

        </div>

        <div className="about-card glass hover-glow p-10 rounded-[35px]">

          <h3 className="text-3xl font-black mb-6 text-cyan-400">
            Vision
          </h3>

          <p className="text-zinc-400 text-lg leading-relaxed">

            Creating startup-grade products with
            cinematic UI and premium motion design.

          </p>

        </div>

      </div>

    </section>

  );
};

export default About;