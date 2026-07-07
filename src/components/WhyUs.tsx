import { Users, Award, Globe2, HeartHandshake } from "lucide-react";

const points = [
  {
    icon: Users,
    title: "Experienced Professionals",
    description:
      "A team of seasoned engineers and consultants with real-world industry experience.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description:
      "Trusted by organizations for reliable, results-driven engineering and ICT solutions.",
  },
  {
    icon: Globe2,
    title: "Pan-African Reach",
    description:
      "Working toward becoming the leading reference point for ICT excellence across Africa.",
  },
  {
    icon: HeartHandshake,
    title: "Client-Centered Approach",
    description:
      "Tailored solutions built around your specific goals, budget and timeline.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-navy relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, var(--orange) 0%, transparent 40%)",
        }}
      />
      <div className="section-container relative">
        <div className="max-w-2xl">
          <span className="text-orange font-semibold text-sm uppercase tracking-wide">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-white">
            A trusted partner for engineering &amp; ICT excellence
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl bg-white/5 border border-white/10 p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange text-white">
                <p.icon size={20} />
              </div>
              <h3 className="mt-5 font-bold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
