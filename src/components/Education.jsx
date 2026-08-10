import educ from "../assets/Graduate.jpg";
import { CheckCircle, GraduationCap } from "lucide-react";

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "Bachelor of Computer Application - BCA",
      field: "Web Development",
    },
  ];

  return (
    <section
      id="education"
      className="
        overflow-hidden
        bg-[#0F172A]
        pt-28
        pb-16
        text-white
        md:pt-32
        md:pb-20
      "
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col items-center gap-10 pt-6 lg:flex-row lg:gap-16 lg:pt-8">

          {/* LEFT IMAGE */}
          <div
            className="w-full lg:w-5/12 flex justify-center lg:justify-start"
            data-aos="fade-right"
          >
            <div className="relative group">

              {/* Hover Glow */}
              <div
                className="
                  absolute -inset-3
                  rounded-2xl
                  bg-cyan-400/30
                  blur-2xl
                  opacity-0
                  group-hover:opacity-100
                  transition-all duration-500
                "
              ></div>

              {/* Back Border */}
              <div
                className="
                  absolute
                  top-3
                  left-3
                  w-full
                  h-full
                  rounded-2xl
                  border
                  border-cyan-500/60
                  transition-all
                  duration-500
                  group-hover:border-cyan-300
                "
              ></div>

              {/* Image */}
              <div
                className="
                  relative
                  z-10
                  bg-[#111a3e]
                  rounded-2xl
                  overflow-hidden
                  border
                  border-[#1f1641]
                "
              >
                <img
                  src={educ}
                  alt="Education"
                  draggable={false}
                  className="
                    h-[340px]
                    w-56
                    sm:h-[420px]
                    sm:w-64
                    md:h-[500px]
                    md:w-80
                    object-cover
                    object-[58%_center]
                    scale-[1.06]
                    transition-transform
                    duration-500
                    group-hover:scale-[1.11]
                  "
                />
              </div>

            </div>
          </div>

{/* RIGHT EDUCATION CONTENT */}
<div
  className="w-full lg:w-7/12"
  data-aos="fade-up"
>
  {/* Education Heading */}
  <div className="mb-6 text-center group">
    <h3 className="text-2xl md:text-3xl font-semibold text-white transition-colors duration-300">
      Education -{" "}
      <span className="text-primary transition-colors duration-300">
        Learning Path
      </span>
    </h3>
  </div>

  {/* EDUCATION CARD */}
  {educationData.map((edu) => (
    <div
      key={edu.id}
      className="
        group relative
        p-6
        rounded-2xl
        bg-[#111a3e]
        border border-[#1f1641]
        transition-all duration-300
        hover:border-primary/50
        hover:shadow-[0_0_20px_-5px_rgba(6,162,194,0.2)]
      "
    >
      {/* Main Information */}
      <div
        className="
          flex flex-col
          sm:flex-row
          sm:items-center
          justify-between
          gap-4
          mb-5
        "
      >
        {/* Degree */}
        <div className="flex items-center gap-3">
          <div
            className="
              p-2
              bg-[#050816]
              rounded-lg
              border border-primary/20
              group-hover:border-primary
              transition-colors
            "
          >
            <GraduationCap
              className="text-primary"
              size={24}
            />
          </div>

          <div>
            <h3
              className="
                text-lg
                font-bold
                text-white
                group-hover:text-primary
                transition-colors
              "
            >
              {edu.degree}
            </h3>
          </div>
        </div>
      </div>

      {/* Field */}
      <div
        className="
          flex items-center gap-2
          text-sm
          text-gray-300
          mb-4
        "
      >
        <span className="text-primary font-semibold">
          Field:
        </span>

        {edu.field}
      </div>

      {/* Campus */}
      <div
        className="
          flex items-center gap-2
          text-sm
          text-gray-300
          mb-4
        "
      >
        <span className="text-primary font-semibold">
          Campus:
        </span>

        AMPICS
      </div>

      {/* University */}
      <div
        className="
          flex items-center gap-2
          text-sm
          text-gray-300
          mb-4
        "
      >
        <span className="text-primary font-semibold">
          University:
        </span>

        Ganpat University
      </div>

      {/* Education Status */}
      <div
        className="
          flex items-center gap-2
          text-xs
          uppercase
          tracking-wider
          text-primary
          font-bold
        "
      >
        <CheckCircle size={14} />
        Completed in 2025
      </div>
    </div>
  ))}
</div>

        </div>
      </div>
    </section>
  );
};

export default Education;