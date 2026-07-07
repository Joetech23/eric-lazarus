import { Target, Compass } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="section-container">
        <div className="max-w-2xl">
          <span className="text-orange font-semibold text-sm uppercase tracking-wide">
            About Us
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">
            Empowering businesses in the digital landscape
          </h2>
          <p className="mt-5 text-gray-600 leading-relaxed">
            Eric Lazarus Ltd brings together experienced professionals
            delivering tailored solutions across engineering, electronics,
            communications and IT. We help organizations navigate complex
            technical challenges and build the capacity they need to thrive
            in a fast-changing world.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 hover:shadow-lg transition-shadow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-orange">
              <Compass size={22} />
            </div>
            <h3 className="mt-5 text-xl font-bold text-navy">Our Vision</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              To be the number one reference point and trusted partner for
              engineering services and ICT excellence in Africa.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 hover:shadow-lg transition-shadow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-orange">
              <Target size={22} />
            </div>
            <h3 className="mt-5 text-xl font-bold text-navy">Our Mission</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              To deliver engineering services, consultancy and ICT training
              that help organizations succeed in a changing world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
