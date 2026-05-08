import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
} from "react-icons/fa";

const Contact = () => {

  return (

    <section
      id="contact"
      className="relative min-h-screen
      bg-[#050816]
      px-6 md:px-10
      py-40 overflow-hidden"
    >

      {/* Glow */}
      <div
        className="absolute left-0 bottom-0
        w-[500px] h-[500px]
        rounded-full blur-[200px]
        opacity-20"
        style={{ background: "#7C3AED" }}
      ></div>

      {/* Heading */}
      <div className="mb-24">

        <p className="uppercase tracking-[5px] text-cyan-400 mb-4">

          Contact

        </p>

        <h2 className="heading-lg">

          LET’S BUILD
          <br />
          SOMETHING
          <br />
          INSANE.

        </h2>

      </div>

      {/* Card */}
      <div
        className="glass hover-glow
        max-w-5xl
        rounded-[40px]
        p-10 md:p-16
        relative overflow-hidden"
      >

        {/* Glow */}
        <div
          className="absolute top-0 right-0
          w-[250px] h-[250px]
          rounded-full blur-[120px]
          opacity-20"
          style={{ background: "#22d3ee" }}
        ></div>

        <div className="relative z-10">

          <p
            className="text-zinc-400
            text-lg md:text-2xl
            leading-relaxed
            max-w-3xl mb-12"
          >

            Open to internships, collaborations,
            startup opportunities and futuristic
            frontend engineering projects.

          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-6 mb-16">

            <a
              href="mailto:ankitp6040@gmail.com"
              className="btn-primary"
            >

              Say Hello

            </a>

            <a
              href="/Ankit_SDE_Intern_Resume (1).pdf"
              target="_blank"
              className="btn-secondary"
            >

              Download Resume

            </a>

          </div>

          {/* Socials */}
          <div className="flex gap-8 text-4xl">

            <a
              href="https://github.com/Ankitpandey860"
              target="_blank"
              className="hover:text-cyan-400 hover:scale-125 duration-300"
            >

              <FaGithub />

            </a>

            <a
              href="https://www.linkedin.com/in/ankit-pandey-042116325/"
              target="_blank"
              className="hover:text-cyan-400 hover:scale-125 duration-300"
            >

              <FaLinkedin />

            </a>

            <a
              href="https://leetcode.com/u/ankitp_andey/"
              target="_blank"
              className="hover:text-cyan-400 hover:scale-125 duration-300"
            >

              <FaCode />

            </a>

            <a
              href="mailto:ankitp6040@gmail.com"
              className="hover:text-cyan-400 hover:scale-125 duration-300"
            >

              <FaEnvelope />

            </a>

          </div>

        </div>

      </div>

    </section>

  );
};

export default Contact;