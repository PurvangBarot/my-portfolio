import hero from "../assets/BoyPc.jpg";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const HeroSection = () => {
  return (
    <section>
      {/* Background Blur */}
      <div className="absolute inset-x-0 top-0 flex h-64 items-start">
        <div className="h-24 w-2/3 bg-gradient-to-br from-[#0c7fac] opacity-30 blur-3xl"></div>
        <div className="h-20 w-3/4 bg-gradient-to-r from-[#289eff] opacity-30 blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 md:gap-14 lg:grid-cols-2 lg:gap-12">

          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-5xl">
              <span className="block">Hello i'am</span>

              <span className="mt-2 block break-words bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent sm:whitespace-nowrap">
                Purvang Brahmbhatt
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8 md:text-lg lg:mx-0">
              I'm a frontend web developer and i build modern, responsive,
              beautiful websites for businesses and individuals.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
              <button className="w-full rounded-full bg-cyan-500 px-8 py-3 text-white transition hover:bg-cyan-600 sm:w-auto">
                Hire Me
              </button>

              <a
                href="/Purvang_Barot_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-8 py-3 text-white transition hover:bg-cyan-600 sm:w-auto"
              >
                View My Resume
              </a>
            </div>

            {/* Social Media Links */}
<div className="mt-6 flex items-center justify-center gap-4 pr-8">

  {/* Instagram */}
  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#24304f] bg-[#111a3e] transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_18px_rgba(6,162,194,0.35)]"
  >
    <FaInstagram
      size={19}
      className="text-[#E4405F] transition-transform duration-300 group-hover:scale-110"
    />
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#24304f] bg-[#111a3e] transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_18px_rgba(6,162,194,0.35)]"
  >
    <FaLinkedin
      size={19}
      className="text-[#0A66C2] transition-transform duration-300 group-hover:scale-110"
    />
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#24304f] bg-[#111a3e] transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_18px_rgba(6,162,194,0.35)]"
  >
    <FaGithub
      size={19}
      className="text-white transition-transform duration-300 group-hover:scale-110"
    />
  </a>

</div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative isolate w-full max-w-[500px]">

              {/* Only this glow rotates; the profile image stays still. */}
              <div
                aria-hidden="true"
                className="hero-orbit pointer-events-none absolute -inset-8 rounded-full blur-3xl sm:-inset-10 lg:-inset-12"
              />

              <img
                src={hero}
                alt="Purvang Brahmbhatt"
                draggable={false}
                className="relative z-10 mx-auto w-full rounded-xl object-cover shadow-2xl"
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;