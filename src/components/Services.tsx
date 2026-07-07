import {
  GraduationCap,
  Lightbulb,
  ClipboardList,
  Shield,
  Megaphone,
  MonitorSmartphone,
  Wrench,
  Boxes,
} from "lucide-react";

const services = [
  {
    icon: GraduationCap,
    title: "ICT & Engineering Training",
    description:
      "Hands-on training across project management, facility management, procurement, computer appreciation, web design, cybersecurity and digital marketing.",
  },
  {
    icon: Lightbulb,
    title: "Consultation Services",
    description:
      "Strategic guidance to help you navigate complex technical and engineering challenges with confidence.",
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description:
      "Contract and agreement support, plus end-to-end project management for engineering and ICT initiatives.",
  },
  {
    icon: Wrench,
    title: "Maintenance Management",
    description:
      "Reliable maintenance management training and support to keep your facilities and systems running smoothly.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Practical cybersecurity training to help your team identify, prevent and respond to digital threats.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Build the digital marketing skills your business needs to grow its reach and revenue online.",
  },
  {
    icon: MonitorSmartphone,
    title: "Web Design",
    description:
      "Modern, professional web design training and services tailored to your brand and business goals.",
  },
  {
    icon: Boxes,
    title: "Procurement Management",
    description:
      "Best-practice procurement management training to streamline sourcing and supply decisions.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="section-container">
        <div className="max-w-2xl">
          <span className="text-orange font-semibold text-sm uppercase tracking-wide">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">
            Engineering, ICT &amp; Training Services
          </h2>
          <p className="mt-5 text-gray-600 leading-relaxed">
            From technical consultation to hands-on training programs, we
            cover the full spectrum of engineering, electronics,
            communications and IT needs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl bg-white border border-gray-100 p-6 hover:-translate-y-1 hover:shadow-xl transition-all"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange/10 text-orange">
                <s.icon size={22} />
              </div>
              <h3 className="mt-5 font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
