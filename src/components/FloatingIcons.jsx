import { FaReact } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiMongodb } from "react-icons/si";

const FloatingIcons = () => {

  const icons = [

    {
      icon: <FaReact />,
      top: "20%",
      left: "10%",
    },

    {
      icon: <SiJavascript />,
      top: "70%",
      left: "15%",
    },

    {
      icon: <SiTailwindcss />,
      top: "30%",
      right: "10%",
    },

    {
      icon: <SiMongodb />,
      top: "75%",
      right: "15%",
    },

  ];

  return (

    <div className="absolute inset-0 pointer-events-none overflow-hidden">

      {icons.map((item, index) => (

        <div

          key={index}

          className="absolute text-cyan-400/20 text-6xl animate-float"

          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}

        >

          {item.icon}

        </div>

      ))}

    </div>

  );
};

export default FloatingIcons;