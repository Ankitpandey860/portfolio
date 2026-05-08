import { useEffect, useState } from "react";
import gsap from "gsap";

const Loader = () => {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const tl = gsap.timeline();

    tl.from(".loader-text", {

      y: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power4.out",

    });

    tl.to(".loader-bar", {

      width: "100%",
      duration: 1.5,
      ease: "power2.inOut",

    });

    tl.to(".loader-screen", {

      y: "-100%",
      duration: 1.2,
      ease: "power4.inOut",

      onComplete: () => {
        setLoading(false);
      },

    });

  }, []);

  if (!loading) return null;

  return (

    <div
      className="loader-screen fixed inset-0 z-[99999]
      bg-black flex flex-col justify-center items-center overflow-hidden"
    >

      {/* Text */}
      <div className="overflow-hidden">

        <h1
          className="loader-text text-[12vw] md:text-[7vw]
          font-black uppercase tracking-[-4px]"
        >

          ANKIT

        </h1>

      </div>

      <div className="overflow-hidden">

        <h1
          className="loader-text text-[12vw] md:text-[7vw]
          font-black uppercase tracking-[-4px]
          text-cyan-400"
        >

          PANDEY

        </h1>

      </div>

      {/* Loading Bar */}
      <div
        className="w-[250px] h-[3px]
        bg-white/10 mt-10 overflow-hidden rounded-full"
      >

        <div
          className="loader-bar h-full w-0 bg-cyan-400"
        ></div>

      </div>

    </div>

  );
};

export default Loader;