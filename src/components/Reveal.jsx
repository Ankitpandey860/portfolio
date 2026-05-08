import { useEffect, useRef } from "react";

const Reveal = ({ children }) => {

  const ref = useRef(null);

  useEffect(() => {

    const observer = new IntersectionObserver(

      ([entry]) => {

        if (entry.isIntersecting) {

          ref.current.classList.add("active");

        }

      },

      {
        threshold: 0.2,
      }

    );

    observer.observe(ref.current);

  }, []);

  return (

    <div
      ref={ref}
      className="reveal"
    >

      {children}

    </div>

  );
};

export default Reveal;