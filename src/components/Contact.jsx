import { useState } from "react";
import { FaEnvelope, FaLinkedin, FaPhone,  FaMapMarkerAlt, } from "react-icons/fa";

const contactInfo = [
  { id: 1, icon: FaEnvelope, title: "Email", value: "hello@example.com", link: "mailto:hello@example.com" },
  { id: 2, icon: FaPhone, title: "Phone", value: "+123 456 7890", link: "tel:+1234567890" },
  { id: 3, icon: FaLinkedin, title: "LinkedIn", value: "linkedin.com/in/purvang-brahmbhatt-74491b254", link: "https://linkedin.com/in/purvang-brahmbhatt-74491b254" },
  { id: 4, icon: FaMapMarkerAlt, title: "Location", value: "Ahmedabad, Gujarat, India" },
];

const ahmedabadMapsUrl = "https://www.google.com/maps/search/?api=1&query=Ahmedabad%2C%20Gujarat%2C%20India";

const Contact = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const [mapPinned, setMapPinned] = useState(false);

  const activateCard = (id) => {
    setActiveCard(id);
    setShowMap(id === 4);
    setMapPinned(id === 4);
  };

  const previewMap = () => {
    setActiveCard(4);
    setShowMap(true);
    setMapPinned(false);
  };

  return (
  <section className="bg-[#0F172A] py-16 text-white md:py-20" id="contact">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-7 text-center" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="text-3xl font-extrabold text-white md:text-4xl">Contact Information</h2>
        {/* <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-primary" /> */}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Contact details: one compact card instead of four tall cards */}
        <div className="rounded-2xl border border-[#344064] bg-[#111a3e] p-5 shadow-[0_0_30px_rgba(0,0,0,0.22)] sm:rounded-3xl sm:p-7 md:p-8"
           data-aos="fade-right"
           data-aos-duration="1000"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
  Get In Touch
</p>
          <h4 className="mt-3 text-2xl font-bold text-white sm:text-2xl">
  Let&apos;s think, Create &amp; Grow together
</h4>
          <p className="mt-2 max-w-md text-sm leading-6 text-gray-400">
  Let&apos;s bring new ideas to life, create something meaningful and grow together.
</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {contactInfo.map(({ id, icon: Icon, title, value, link }) => (
              <div
                key={id}
                role="button"
                tabIndex={0}
                onClick={() => activateCard(id)}
                onTouchStart={() => activateCard(id)}
                onMouseEnter={() => {
                  if (id === 4) previewMap();
                }}
                onMouseLeave={() => {
                  if (id === 4 && !mapPinned) {
                    setActiveCard(null);
                    setShowMap(false);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    activateCard(id);
                  }
                }}
                className={`flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 outline-none transition-all duration-300 ${
                  activeCard === id
                    ? "border-primary/60 bg-[#0F172A] shadow-[0_0_22px_-6px_rgba(6,162,194,.55)]"
                    : "border-transparent bg-[#0F172A]/70 hover:border-primary/60 hover:shadow-[0_0_22px_-6px_rgba(6,162,194,.4)] focus-visible:border-primary/60 focus-visible:shadow-[0_0_22px_-6px_rgba(6,162,194,.55)]"
                }`}
              >
                <Icon size={17} className="shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">{title}</p>
                  {link ? (
                    <a
                      href={link}
                      target={title === "LinkedIn" ? "_blank" : undefined}
                      rel={title === "LinkedIn" ? "noopener noreferrer" : undefined}
                      className="block truncate text-xs text-gray-400 transition hover:text-primary"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="truncate text-xs text-gray-400">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {showMap && (
            <a
              href={ahmedabadMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-4 block h-44 overflow-hidden rounded-xl border border-primary/40 
              outline-none transition hover:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Open Ahmedabad, Gujarat, India in Google Maps">

              <iframe
                title="Ahmedabad, Gujarat, India map"
                src="https://www.google.com/maps?q=Ahmedabad%2C%20Gujarat%2C%20India&output=embed"
                className="pointer-events-none h-full w-full grayscale-[15%] transition duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute inset-x-0 bottom-0 bg-[#071426]/85 px-3 py-2 text-center text-xs font-semibold text-white">
                Open into google map
              </span>
            </a>
          )}
        </div>

        <div className="self-start rounded-2xl border border-[#344064] bg-[#111a3e] p-5 shadow-[0_0_30px_rgba(0,0,0,0.22)] sm:rounded-3xl sm:p-7 md:p-8"
  data-aos="fade-left"
  data-aos-duration="1000"
>
          <h3 className="text-2xl font-bold text-white">Send Message</h3>

          <form className="mt-5 grid gap-3" onSubmit={(event) => event.preventDefault()}>
            <input
              type="text"
              placeholder="Your Name*"
              className="w-full rounded-xl border border-[#24304f] bg-[#0F172A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-primary"
            />
            <input
              type="email"
              placeholder="Email Address*"
              className="w-full rounded-xl border border-[#24304f] bg-[#0F172A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-primary"
            />
            <input
              type="url"
              placeholder="Your Website (Optional)"
              className="w-full rounded-xl border border-[#24304f] bg-[#0F172A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-primary"
            />
            <textarea
              rows={3}
              placeholder="Write your message..."
              className="w-full resize-none rounded-xl border border-[#24304f] bg-[#0F172A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-primary"
            />
            {/* Current cyan button color intentionally preserved */}
            <button
              type="submit"
              className="mt-1 w-full rounded-xl bg-cyan-500 py-3 text-base font-semibold text-white transition-all duration-300 hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Contact;