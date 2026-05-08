const Experience = () => {

  const timeline = [

    {
      year: "2024",
      title: "Started B.Tech CSE @ MSIT",
      desc: "Began Computer Science journey with strong focus on problem solving and web technologies.",
    },

    {
      year: "2025",
      title: "Frontend + MERN Development",
      desc: "Built scalable React applications and explored backend systems with Node.js and MongoDB.",
    },

    {
      year: "2025",
      title: "Competitive Programming",
      desc: "Solved 450+ LeetCode problems and achieved 1652 contest rating in competitive programming.",
    },

    {
      year: "2026",
      title: "AI + Full Stack Engineering",
      desc: "Developed ResumeInsight-AI using MERN, WebSockets, Gemini API and async processing pipelines.",
    },

  ];

  return (

    <section
      className="relative
      py-40
      px-6 md:px-10
      bg-[#050816]
      overflow-hidden"
    >

      {/* Glow */}
      <div
        className="absolute left-0 top-0
        w-[400px] h-[400px]
        rounded-full blur-[180px]
        opacity-20"
        style={{ background: "#7C3AED" }}
      ></div>

      {/* Heading */}
      <div className="mb-24 relative z-10">

        <p
          className="uppercase tracking-[5px]
          text-cyan-400 mb-4"
        >

          Journey

        </p>

        <h2 className="heading-lg">

          EXPERIENCE &
          <br />
          GROWTH.

        </h2>

      </div>

      {/* Timeline */}
      <div
        className="relative
        border-l border-white/10
        ml-4 md:ml-10
        flex flex-col gap-16"
      >

        {

          timeline.map((item, index) => (

            <div
              key={index}
              className="relative pl-10"
            >

              {/* Dot */}
              <div
                className="absolute
                left-[-10px]
                top-2
                w-5 h-5
                rounded-full
                bg-cyan-400"
              ></div>

              {/* Card */}
              <div
                className="glass hover-glow
                rounded-[30px]
                p-8 md:p-10"
              >

                <span
                  className="text-cyan-400
                  text-sm tracking-[3px]"
                >

                  {item.year}

                </span>

                <h3
                  className="text-3xl md:text-4xl
                  font-black mt-4 mb-6"
                >

                  {item.title}

                </h3>

                <p
                  className="text-zinc-400
                  text-lg leading-relaxed"
                >

                  {item.desc}

                </p>

              </div>

            </div>

          ))

        }

      </div>

    </section>

  );
};

export default Experience;