import { useEffect, useState } from "react";

const ScrollProgress = () => {

  const [scroll, setScroll] = useState(0);

  useEffect(() => {

    const handleScroll = () => {

      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const scrollProgress =
        (window.scrollY / totalHeight) * 100;

      setScroll(scrollProgress);

    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  return (

    <div
      className="fixed top-0 left-0
      h-[4px]
      z-[999999]
      bg-cyan-400"
      style={{
        width: `${scroll}%`,
      }}
    />

  );
};

export default ScrollProgress;
