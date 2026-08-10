import about from "../assets/About.jpg";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[#0F172A] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-10 lg:gap-16 lg:px-8">

        {/* Left Content */}
        <div
          data-aos="fade-right"
          className="w-full max-w-xl"
        >
          {/* Heading */}
          <h3 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-4xl lg:text-5xl">
            More{" "}
            <span className="text-[#06A2C2]">
              About
            </span>{" "}
            Me
          </h3>

          {/* About Information */}
          <p className="mb-7 text-sm leading-7 text-gray-400 sm:mb-8 sm:text-base sm:leading-8 lg:text-lg lg:leading-9">
            I am a BCA graduate from Ganpat University with a strong interest
            in frontend web development. I enjoy building modern, responsive,
            and user-friendly websites using technologies such as HTML, CSS,
            JavaScript, and React.js.
          </p>

          <p className="text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 lg:text-lg lg:leading-9">
            I have hands-on experience working on web development projects and
            continuously improve my skills by learning new technologies and
            building practical projects. I am looking for an opportunity where
            I can contribute my skills, learn from experienced professionals,
            and grow as a frontend developer.
          </p>
        </div>

        {/* Right Image */}
        <div
          className="flex w-full justify-center md:justify-end"
          data-aos="fade-left"
        >
          <div
            className="
              relative
              h-[250px]
              w-full
              max-w-[480px]
              overflow-hidden
              rounded-2xl
              border
              border-[#1f1641]
              transition-all
              duration-500
              hover:scale-[1.02]
              hover:shadow-[0_0_25px_6px_rgba(14,165,233,0.45)]
              sm:h-[300px]
              md:h-[300px]
              lg:h-[340px]
            "
          >
            <div className="relative z-10 h-full w-full">
              <img
                src={about}
                alt="About"
                draggable={false}
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-500
                  hover:scale-110
                "
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;