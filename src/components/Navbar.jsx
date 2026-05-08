import { useState, useEffect } from "react";
import gsap from "gsap";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    if (menuOpen) {

      gsap.from(".menu-link", {

        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power4.out",

      });

    }

  }, [menuOpen]);

  return (

    <>

      {/* Navbar */}
      <nav
        className="fixed top-0 left-0 w-full z-[1000]
        px-6 md:px-10 py-6
        flex items-center justify-between
        backdrop-blur-xl
        bg-black/10
        border-b border-white/5"
      >

        {/* Logo */}
        <div className="relative">

          <a
            href="#home"
            className="text-2xl md:text-3xl
            font-black tracking-[4px]"
          >

            AP.

          </a>

          <div
            className="absolute -bottom-1 left-0
            w-full h-[2px]
            bg-cyan-400"
          ></div>

        </div>

        {/* Desktop Nav */}
        <div
          className="hidden md:flex items-center
          gap-10 uppercase tracking-[3px] text-sm"
        >

          <a
            href="#home"
            className="hover:text-cyan-400 duration-300"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-cyan-400 duration-300"
          >
            About
          </a>

          <a
            href="#skills"
            className="hover:text-cyan-400 duration-300"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="hover:text-cyan-400 duration-300"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-cyan-400 duration-300"
          >
            Contact
          </a>

        </div>

        {/* Resume */}
        <a
          href="#"
          className="hidden md:flex
          items-center justify-center
          btn-primary"
        >

          Resume

        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden flex flex-col gap-1"
        >

          <span className="w-7 h-[2px] bg-white"></span>
          <span className="w-7 h-[2px] bg-white"></span>
          <span className="w-7 h-[2px] bg-white"></span>

        </button>

      </nav>

      {/* Fullscreen Menu */}
      {

        menuOpen && (

          <div
            className="fixed inset-0 z-[9999]
            bg-black flex flex-col
            items-center justify-center"
          >

            {/* Close Button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-8 right-8
              text-5xl text-white"
            >

              ×

            </button>

            {/* Links */}
            <div
              className="flex flex-col items-center
              gap-6"
            >

              {

                [

                  {
                    name: "Home",
                    link: "#home",
                  },

                  {
                    name: "About",
                    link: "#about",
                  },

                  {
                    name: "Skills",
                    link: "#skills",
                  },

                  {
                    name: "Projects",
                    link: "#projects",
                  },

                  {
                    name: "Contact",
                    link: "#contact",
                  },

                ].map((item, index) => (

                  <a

                    key={index}

                    href={item.link}

                    className="menu-link
                    text-[14vw] md:text-[7vw]
                    font-black uppercase
                    leading-none
                    hover:text-cyan-400
                    duration-300"

                    onClick={() => setMenuOpen(false)}

                  >

                    {item.name}

                  </a>

                ))

              }

            </div>

          </div>

        )

      }

    </>

  );
};

export default Navbar;