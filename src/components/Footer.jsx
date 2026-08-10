const Footer = () => {
  return (
    <footer
      className="
        w-full
        border-t border-[#2a3448]
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-4
          py-5
          sm:px-6
          lg:px-8
          sm:h-[100px]
          flex
          flex-col
          gap-1
          sm:flex-row
          items-center
          justify-center
          text-center
          sm:justify-between
          sm:text-left
        "
      >
        {/* Left Side */}
        <h2 className="text-2xl font-extrabold tracking-wide text-white sm:text-4xl">
          PORTFOLIO
          <span className="text-primary">.</span>
        </h2>

        {/* Right Side */}
        <p className="text-sm font-medium text-[#49566f] sm:text-xl">
          All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
