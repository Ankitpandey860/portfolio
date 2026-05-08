import {
  FaGithub,
  FaLinkedin,
  FaCode,
} from "react-icons/fa";

const CodingProfiles = () => {

  const profiles = [

    {
      icon: <FaGithub />,
      title: "GitHub",
      desc: "Projects, commits and engineering work.",
      link: "https://github.com/Ankitpandey860",
    },

    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      desc: "Professional profile and connections.",
      link: "https://www.linkedin.com/in/ankit-pandey-042116325/",
    },

    {
      icon: <FaCode />,
      title: "LeetCode",
      desc: "450+ problems solved with 1652 rating.",
      link: "https://leetcode.com/u/ankitp_andey/",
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
        className="absolute right-0 bottom-0
        w-[500px] h-[500px]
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

          Profiles

        </p>

        <h2 className="heading-lg">

          CODING
          <br />
          PRESENCE.

        </h2>

      </div>

      {/* Cards */}
      <div
        className="grid
        grid-cols-1
        md:grid-cols-3
        gap-8 relative z-10"
      >

        {

          profiles.map((profile, index) => (

            <a

              key={index}

              href={profile.link}

              target="_blank"

              className="glass hover-glow
              rounded-[35px]
              p-10
              flex flex-col"

            >

              <div
                className="text-6xl
                text-cyan-400
                mb-8"
              >

                {profile.icon}

              </div>

              <h3
                className="text-3xl
                font-black mb-4"
              >

                {profile.title}

              </h3>

              <p
                className="text-zinc-400
                text-lg leading-relaxed"
              >

                {profile.desc}

              </p>

            </a>

          ))

        }

      </div>

    </section>

  );
};

export default CodingProfiles;