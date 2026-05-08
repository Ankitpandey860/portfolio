const Stats = () => {

  const stats = [

    {
      number: "450+",
      label: "LeetCode Problems",
    },

    {
      number: "1652",
      label: "Contest Rating",
    },

    {
      number: "8.45",
      label: "CGPA",
    },

    {
      number: "10+",
      label: "GitHub Projects",
    },

  ];

  return (

    <section
      className="relative bg-[#070B1A]
      py-32 px-6 md:px-10"
    >

      {/* Glow */}
      <div
        className="absolute left-0 top-0
        w-[400px] h-[400px]
        rounded-full blur-[180px]
        opacity-20"
        style={{ background: "#7C3AED" }}
      ></div>

      <div
        className="grid grid-cols-2
        md:grid-cols-4 gap-8 relative z-10"
      >

        {

          stats.map((item, index) => (

            <div
              key={index}
              className="glass hover-glow
              rounded-[30px]
              p-10 text-center"
            >

              <h2
                className="text-5xl md:text-6xl
                font-black text-cyan-400 mb-4"
              >

                {item.number}

              </h2>

              <p className="text-zinc-400">

                {item.label}

              </p>

            </div>

          ))

        }

      </div>

    </section>

  );
};

export default Stats;