import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import FloatingIcons from "./FloatingIcons";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {

  const heroRef = useRef(null);

  useEffect(() => {

    gsap.from(".hero-text", {

      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power4.out",

    });

    gsap.to(".hero-card", {

      y: -30,

      repeat: -1,

      yoyo: true,

      duration: 3,

      ease: "sine.inOut",

    });

  }, []);

  return (

    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen
      flex items-center
      overflow-hidden
      px-6 md:px-10
      pt-32"
    >

      {/* Background Grid */}
      <div className="grid-bg"></div>

      {/* Floating Icons */}
      <FloatingIcons />

      {/* Glow */}
      <div
        className="glow top-0 left-0"
        style={{ background: "#00F5FF" }}
      ></div>

      <div
        className="glow bottom-0 right-0"
        style={{ background: "#7C3AED" }}
      ></div>

      {/* Main Layout */}
      <div
        className="relative z-10
        w-full
        grid lg:grid-cols-2
        gap-16 items-center"
      >

        {/* LEFT */}
        <div className="max-w-3xl">

          <p
            className="hero-text
            uppercase tracking-[6px]
            text-cyan-400
            mb-6 text-sm"
          >

            Full Stack Developer • DSA Enthusiast

          </p>

          <h1
            className="hero-text
            text-[16vw] md:text-[8vw]
            font-black uppercase
            leading-[0.9]
            tracking-[-6px]"
          >

            ANKIT
            <br />
            PANDEY

          </h1>

          <p
            className="hero-text
            mt-8
            text-white/90
            text-lg md:text-2xl
            leading-relaxed"
          >

            CS sophomore at MSIT Delhi building
            scalable MERN applications,
            AI-powered systems and cinematic
            frontend experiences.

          </p>

          {/* Buttons */}
          <div
            className="hero-text
            flex flex-wrap gap-6
            mt-12"
          >

            <MagneticButton>

              Explore Work

            </MagneticButton>

            <a
              href="#contact"
              className="btn-secondary"
            >

              Contact Me

            </a>

          </div>

        </div>

        {/* RIGHT */}
        <div
          className="hero-card
          relative
          hidden lg:flex
          justify-center"
        >

          <div
            className="glass
            w-[420px]
            h-[420px]
            rounded-[50px]
            flex items-center
            justify-center
            relative overflow-hidden"
          >

            {/* Glow */}
            <div
              className="absolute
              w-[250px]
              h-[250px]
              rounded-full
              blur-[120px]
              opacity-30"
              style={{ background: "#22d3ee" }}
            ></div>

            {/* Text */}
            <h2
              className="relative z-10
              text-8xl
              font-black
              text-cyan-400"
            >

              DEV

            </h2>

          </div>

        </div>

      </div>

    </section>

  );
};

export default Hero;