import {
  Award,
  ShieldCheck,
  Calendar,
  ExternalLink,
} from "lucide-react";

const Certificates = () => {
  const certifications = [
    {
      id: 1,
      title: "Lorem ipsum dolor sit amet consectetur adipisicing.",
      issuer: "Coursera",
      date: "Dec 2023",
      link: "#",
      desc: "Deleniti, consectetur? Est itaque, libero vero voluptatas ipsa laudantium.",
    },
    {
      id: 2,
      title: "Lorem ipsum dolor sit amet consectetur adipisicing.",
      issuer: "Amazon Web Services",
      date: "Oct 2025",
      link: "#",
      desc: "Deleniti, consectetur? Est itaque, libero vero voluptatas ipsa laudantium.",
    },
    {
      id: 3,
      title: "Lorem ipsum dolor sit amet consectetur adipisicing.",
      issuer: "Udemy",
      date: "Dec 2026",
      link: "#",
      desc: "Deleniti, consectetur? Est itaque, libero vero voluptatas ipsa laudantium.",
    },
  ];

  return (
    <section
      className="overflow-hidden bg-[#0F172A] py-16 text-white md:py-20"
      id="certificates"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div
          className="mb-14 text-center"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-offset="120"
        >
          <p className="text-primary text-sm uppercase tracking-widest mb-2 font-semibold">
            Achievements
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Certifications
          </h2>
        </div>

        {/* Certification Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              data-aos="fade-up"
              data-aos-duration="900"
              data-aos-delay={index * 150}
              data-aos-offset="120"
              className="
                group
                relative
                rounded-2xl
                border
                border-[#1f1641]
                bg-[#111a3e]
                p-6
                transition-all
                duration-300
                hover:border-primary/50
                hover:shadow-[0_0_20px_-5px_rgba(6,162,194,0.2)]
                hover:-translate-y-2
              "
            >

              {/* Top Information */}
              <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck
                    size={14}
                    className="text-primary"
                  />
                  {cert.issuer}
                </span>

                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {cert.date}
                </span>
              </div>

              {/* Certificate Title */}
              <h3 className="mb-3 text-xl font-bold transition-colors group-hover:text-primary">
                {cert.title}
              </h3>

              {/* Description */}
              <p className="mb-6 line-clamp-2 text-sm text-gray-400">
                {cert.desc}
              </p>

              {/* View Certificate */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-2
                  border-b
                  border-transparent
                  pb-1
                  text-sm
                  font-medium
                  text-primary
                  transition-colors
                  hover:border-white
                  hover:text-white
                "
              >
                View Certificate
                <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certificates;