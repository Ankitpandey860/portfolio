import {
  FaReact,
  FaNodeJs,
  FaGithub,
  FaJava,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiTailwindcss,
  SiCplusplus,
  SiMysql,
  SiSocketdotio,
  SiPostman,
} from "react-icons/si";

const Skills = () => {

  const skills = [

    {
      icon: <FaReact />,
      name: "React",
    },

    {
      icon: <FaNodeJs />,
      name: "Node.js",
    },

    {
      icon: <SiExpress />,
      name: "Express",
    },

    {
      icon: <SiMongodb />,
      name: "MongoDB",
    },

    {
      icon: <SiJavascript />,
      name: "JavaScript",
    },

    {
      icon: <SiTailwindcss />,
      name: "Tailwind",
    },

    {
      icon: <SiCplusplus />,
      name: "C++",
    },

    {
      icon: <FaJava />,
      name: "Java",
    },

    {
      icon: <SiMysql />,
      name: "SQL",
    },

    {
      icon: <SiSocketdotio />,
      name: "Socket.io",
    },

    {
      icon: <FaGithub />,
      name: "GitHub",
    },

    {
      icon: <SiPostman />,
      name: "Postman",
    },

  ];

  return (

    <section
      id="skills"
      className="relative
      py-40
      px-6 md:px-10
      bg-[#070B1A]
      overflow-hidden"
    >

      {/* Glow */}
      <div
        className="absolute right-0 top-0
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

          Skills

        </p>

        <h2 className="heading-lg">

          TECH STACK &
          <br />
          TOOLS.

        </h2>

      </div>

      {/* Grid */}
      <div
        className="grid
        grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-8 relative z-10"
      >

        {

          skills.map((skill, index) => (

            <div
              key={index}
              className="glass hover-glow
              rounded-[30px]
              p-10
              flex flex-col
              items-center justify-center
              text-center
              group"
            >

              <div
                className="text-6xl md:text-7xl
                text-cyan-400
                mb-6
                group-hover:scale-125
                duration-300"
              >

                {skill.icon}

              </div>

              <h3
                className="text-xl md:text-2xl
                font-bold"
              >

                {skill.name}

              </h3>

            </div>

          ))

        }

      </div>

    </section>

  );
};

export default Skills;