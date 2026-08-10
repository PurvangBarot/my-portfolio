import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Education", href: "#education" },
    { name: "Certification", href: "#certificates" },
    { name: "About Me", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
  ];

  const scrollToSection = (href) => {
    setIsMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className='relative z-50 px-4 py-5 sm:px-6 sm:py-6 lg:px-8'>
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* LOGO */}

        <div className="cursor-pointer text-2xl font-black text-white sm:text-3xl">
          Portfolio 
          <span className="text-primary"></span>
        </div>

        {/* Navigation */}
        <nav className="hidden xl:flex items-center gap-10">
          <ul className="flex gap-8">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => scrollToSection(item.href)}
                  className='relative text-base font-medium text-gray-300 transition-colors hover:text-white after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white after:content-[""] after:transition-transform after:duration-300 hover:after:scale-x-100 active:after:scale-x-100 focus-visible:after:scale-x-100'
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => scrollToSection("#contact")}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-md text-base font-semibold shadow-cyan-500/30 transition duration-300">
            Contact Me
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="text-white xl:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className='fixed inset-0 bg-black/60 backdrop-blur-sm xl:hidden'
          onClick={() => setIsMenuOpen(false)}>
          </div>
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 z-50 flex h-full w-[min(20rem,85vw)] flex-col bg-[#111827] p-6 transition-transform duration-300 xl:hidden sm:p-8 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } p-8 flex flex-col`}>
          
        <button
          className='self-end text-white mb-10'
          onClick={() => setIsMenuOpen(false)}>
          <X size={32} />
        </button>

        <ul className="flex flex-col gap-8">
          {menuItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => scrollToSection(item.href)}
                className='relative text-xl font-semibold text-white transition-colors hover:text-primary after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white after:content-[""] after:transition-transform after:duration-300 hover:after:scale-x-100 active:after:scale-x-100 focus-visible:after:scale-x-100'>
                {item.name}
              </button>
            </li>
          ))}

          <li className="pt-6">
        <button
         onClick={() => scrollToSection("#contact")}
         className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-md text-lg font-semibold shadow-md shadow-cyan-500/30 transition duration-300">
         Contact Me
        </button>

          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
