import { Code2 } from "lucide-react";
import { FaFigma, FaGithub, FaHtml5, FaJs, FaReact } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const skills = [
  { name: "React JS", icon: FaReact, color: "#61dafb" },
  { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "HTML5", icon: FaHtml5, color: "#f16529" },
  { name: "GitHub", icon: FaGithub, color: "#ffffff" },
  { name: "Figma", icon: FaFigma, color: "#f24e1e" },
];

const Expericence = () => (
  <section
    id="skills"
    className="overflow-hidden bg-[#0F172A] py-16 text-white md:py-20"
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

      {/* Heading */}
      <div
        className="mb-10 text-center md:mb-12"
        data-aos="fade-up"
        data-aos-duration="900"
        data-aos-offset="120"
      >
        <h2 className="text-4xl font-extrabold text-white md:text-5xl">
          TECH STACK
        </h2>

        <h3 className="mt-4 text-xl font-medium text-white md:text-2xl">
          Technologies I use to build{" "}
          <span className="text-primary">
            modern web experiences
          </span>
        </h3>
      </div>

      {/* Skill Constellation */}
      <div
        className="skill-constellation relative mx-auto mt-10 h-[335px] max-w-5xl sm:h-[355px] md:mt-12 md:h-[390px]"
        data-aos="zoom-in"
        data-aos-duration="1000"
        data-aos-offset="120"
      >
        <svg
          className="pointer-events-none absolute inset-x-0 top-8 hidden h-[315px] w-full md:block"
          viewBox="0 0 1000 315"
          fill="none"
          aria-hidden="true"
        >
          <path d="M92 12 C150 105 365 175 500 278" />
          <path d="M255 12 C290 105 405 180 500 278" />
          <path d="M418 12 C425 110 470 190 500 278" />
          <path d="M582 12 C575 110 530 190 500 278" />
          <path d="M745 12 C710 105 595 180 500 278" />
          <path d="M908 12 C850 105 635 175 500 278" />
        </svg>

        {/* Skill Icons */}
        <div className="absolute inset-x-0 top-0 grid grid-cols-3 justify-items-center gap-y-5 sm:grid-cols-6 sm:gap-0">
          {skills.map(({ name, icon: Icon, color }, index) => (
            <div
              key={name}
              className="flex flex-col items-center gap-2"
              data-aos="fade-down"
              data-aos-duration="800"
              data-aos-delay={index * 100}
            >
              <div
                className="skill-node"
                style={{ "--skill-color": color }}
                title={name}
              >
                <Icon size={25} />
              </div>

              <span className="text-xs font-medium text-gray-300">
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Center Code Icon */}
        <div
          className="absolute left-1/2 top-[190px] flex -translate-x-1/2 items-center justify-center md:top-[225px]"
          data-aos="zoom-in"
          data-aos-duration="1000"
          data-aos-delay="400"
        >
          <div className="skill-ring skill-ring-outer" />
          <div className="skill-ring skill-ring-inner" />

          <div className="skill-core flex h-28 w-28 items-center justify-center rounded-full md:h-32 md:w-32">
            <Code2
              size={52}
              strokeWidth={1.75}
              className="text-white"
            />
          </div>
        </div>
      </div>

    </div>
  </section>
);

export default Expericence;