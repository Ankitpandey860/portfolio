import { useEffect, useRef } from "react";

import gsap from "gsap";

import Tilt from "react-parallax-tilt";

const Projects = () => {

  const sectionRef = useRef(null);

  useEffect(() => {

    gsap.from(".project-card", {

      y: 100,

      opacity: 0,

      duration: 1,

      stagger: 0.2,

      ease: "power4.out",

      scrollTrigger: {

        trigger: sectionRef.current,

        start: "top 70%",

      },

    });

  }, []);

  const projects = [

    {
      title: "ResumeInsight-AI",

      desc:
        "AI-powered resume analysis platform with async queues, WebSockets and multi-provider LLM architecture.",

      tech:
        "MERN • Gemini API • Socket.io",

      gradient:
        "from-cyan-400/20 to-blue-500/20",
    },

    {
      title: "Employee Management System",

      desc:
        "React-based employee dashboard with reusable architecture and persistent local storage.",

      tech:
        "React • CRUD • JavaScript",

      gradient:
        "from-purple-500/20 to-pink-500/20",
    },

    {
      title: "Crypto Dashboard",

      desc:
        "Live crypto analytics dashboard with real-time API integration and responsive UI.",

      tech:
        "React • REST APIs • Async",

      gradient:
        "from-green-400/20 to-cyan-500/20",
    },

    {
      title: "Portfolio Website",

      desc:
        "Cinematic portfolio with GSAP animations, smooth scrolling and futuristic motion design.",

      tech:
        "React • GSAP • Tailwind",

      gradient:
        "from-orange-400/20 to-red-500/20",
    },

  ];

  return (

    <section
      id="projects"
      ref={sectionRef}
      className="relative
      py-40
      px-6 md:px-10
      bg-[#070B1A]
      overflow-hidden"
    >

      {/* Glow */}
      <div
        className="absolute top-0 right-0
        w-[500px] h-[500px]
        rounded-full blur-[180px]
        opacity-20"
        style={{ background: "#22d3ee" }}
      ></div>

      {/* Heading */}
      <div className="mb-24 relative z-10">

        <p
          className="uppercase tracking-[5px]
          text-cyan-400 mb-4"
        >

          Projects

        </p>

        <h2 className="heading-lg">

          FEATURED
          <br />
          WORK.

        </h2>

      </div>

      {/* Grid */}
      <div
        className="grid
        grid-cols-1
        lg:grid-cols-2
        gap-10
        relative z-10"
      >

        {

          projects.map((project, index) => (

            <Tilt

              key={index}

              tiltMaxAngleX={8}
              tiltMaxAngleY={8}

              perspective={1200}

              scale={1.02}

              transitionSpeed={1500}

              gyroscope={true}

              className="project-card"

            >

              <div
                className={`glass hover-glow
                rounded-[40px]
                overflow-hidden
                h-full
                bg-gradient-to-br ${project.gradient}`}
              >

                {/* Top Visual */}
                <div
                  className="h-[250px]
                  flex items-center justify-center
                  border-b border-white/10"
                >

                  <h3
                    className="text-5xl md:text-6xl
                    font-black text-white/20
                    uppercase"
                  >

                    {project.title.split(" ")[0]}

                  </h3>

                </div>

                {/* Content */}
                <div className="p-10">

                  <p
                    className="uppercase tracking-[4px]
                    text-cyan-400 mb-4 text-sm"
                  >

                    Featured Project

                  </p>

                  <h3
                    className="text-3xl md:text-5xl
                    font-black mb-6"
                  >

                    {project.title}

                  </h3>

                  <p
                    className="text-zinc-300
                    text-lg leading-relaxed
                    mb-10"
                  >

                    {project.desc}

                  </p>

                  {/* Footer */}
                  <div
                    className="flex items-center
                    justify-between flex-wrap gap-6"
                  >

                    <span className="text-cyan-400">

                      {project.tech}

                    </span>

                    <div className="flex gap-4">

                      <button className="btn-primary">

                        Live Demo

                      </button>

                      <button className="btn-secondary">

                        GitHub

                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </Tilt>

          ))

        }

      </div>

    </section>

  );
};

export default Projects;