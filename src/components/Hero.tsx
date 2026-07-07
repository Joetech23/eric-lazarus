import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy pt-32 pb-24 md:pt-44 md:pb-32"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, var(--orange) 0%, transparent 40%), radial-gradient(circle at 80% 60%, var(--navy-light) 0%, transparent 50%)",
        }}
      />
      <div className="section-container relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-orange tracking-wide uppercase">
            <ShieldCheck size={14} /> Engineering &middot; ICT &middot; Training
          </span>
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
            Info Tech, Electricals,
            <span className="text-orange"> Training</span> &amp;
            Consultation
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-lg">
            Eric Lazarus Ltd empowers businesses across Africa with expert
            engineering services, technical consultation, and hands-on ICT
            training in electrical engineering, electronics, communications
            and IT.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="/training" className="btn-primary">
              Free Electrical Training <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-outline">
              Talk to a Consultant
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <p className="text-2xl font-bold text-white">10+</p>
              <p className="text-xs text-white/60 mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">8+</p>
              <p className="text-xs text-white/60 mt-1">Training Tracks</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-xs text-white/60 mt-1">Client Focused</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto">
          <div className="absolute -inset-6 rounded-3xl bg-orange/20 blur-3xl" />
          <div className="relative rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
            <Image
              src="/images/consultant.png"
              alt="Engineering consultant"
              width={420}
              height={420}
              className="w-full max-w-sm mx-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
