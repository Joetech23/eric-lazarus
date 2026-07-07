import Link from "next/link";
import {
  ArrowRight,
  Zap,
  CheckCircle2,
  MapPin,
  Clock,
  Award,
  BadgeCheck,
  Users,
  Sparkles,
} from "lucide-react";

const eligibility = [
  "Are a Nigerian citizen",
  "Possess a valid National Identification Number (NIN)",
  "Can read and write in English Language",
  "Are passionate about learning a practical skill",
  "Are willing to attend training consistently for 6–12 months",
  "Are committed, disciplined, and ready to build a brighter future",
];

const benefits = [
  {
    icon: Award,
    title: "Nationally Relevant Certification",
    text: "Graduate as a certified Electrical Installation & Maintenance Technician.",
  },
  {
    icon: BadgeCheck,
    title: "100% Free Training",
    text: "No tuition. We invest in your skills so you can build a better future.",
  },
  {
    icon: Users,
    title: "Hands-on Learning",
    text: "Practical, workshop-based training led by experienced professionals.",
  },
  {
    icon: Sparkles,
    title: "Career Pathways",
    text: "Open doors to employment, entrepreneurship and financial independence.",
  },
];

export default function TrainingLanding() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pt-32 pb-24 md:pt-40 md:pb-28">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, var(--orange) 0%, transparent 40%), radial-gradient(circle at 85% 70%, var(--navy-light) 0%, transparent 50%)",
          }}
        />
        <div className="section-container relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange/20 px-4 py-1.5 text-xs font-bold text-orange tracking-wide uppercase">
            <Zap size={14} /> Free Technical Skills Training in Abuja
          </span>
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
            Become a Certified{" "}
            <span className="text-orange">Electrical Installation</span> &amp;
            Maintenance Technician
          </h1>
          <p className="mt-6 text-lg text-white/70">
            Join our maiden cohort of trainees in electrical installation and
            maintenance at our serene learning center in Jukwoyi, Abuja. Acquire
            a life-changing technical skill that opens doors to employment,
            entrepreneurship and financial independence.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-orange" /> Jukwoyi, Abuja
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="text-orange" /> 6–12 months
            </span>
            <span className="inline-flex items-center gap-2">
              <BadgeCheck size={16} className="text-orange" /> 100% Free
            </span>
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/apply" className="btn-primary text-base">
              Apply Now <ArrowRight size={18} />
            </Link>
            <a href="#eligibility" className="btn-outline text-base">
              Check Eligibility
            </a>
          </div>
          <p className="mt-4 text-sm text-orange font-medium">
            Spaces are limited — act fast! Seize the chance.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="section-container max-w-3xl">
          <h2 className="text-3xl font-extrabold text-navy">
            We are on again! Seize the chance, and act fast.
          </h2>
          <p className="mt-5 text-gray-600 leading-relaxed">
            Are you a young Nigerian eager to acquire a life-changing technical
            skill that can open doors to employment, entrepreneurship and
            financial independence? Wait no more! We are looking for serious,
            committed and passionate individuals who are ready to learn and
            transform their future.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="section-container">
          <div className="max-w-2xl">
            <span className="text-orange font-semibold text-sm uppercase tracking-wide">
              Why Join This Programme
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">
              A real skill. A brighter future.
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl bg-white border border-gray-100 p-6 hover:-translate-y-1 hover:shadow-xl transition-all"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange/10 text-orange">
                  <b.icon size={22} />
                </div>
                <h3 className="mt-5 font-bold text-navy">{b.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {b.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section id="eligibility" className="py-20 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-orange font-semibold text-sm uppercase tracking-wide">
              Who Can Apply?
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">
              You are eligible if you…
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Selection will be based on eligibility and commitment. Complete
              your registration today and take the first step toward a rewarding
              technical career.
            </p>
            <Link href="/apply" className="btn-primary mt-8">
              Start Your Application <ArrowRight size={18} />
            </Link>
          </div>

          <ul className="space-y-4">
            {eligibility.map((e) => (
              <li
                key={e}
                className="flex items-start gap-3 rounded-xl bg-gray-50 border border-gray-100 px-5 py-4"
              >
                <CheckCircle2
                  className="shrink-0 text-orange mt-0.5"
                  size={20}
                />
                <span className="text-navy font-medium">{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-navy relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 30%, var(--orange) 0%, transparent 45%)",
          }}
        />
        <div className="section-container relative text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Apply Now — Spaces Are Limited!
          </h2>
          <p className="mt-4 text-white/70">
            Click below and complete your registration today. Your brighter
            future starts here.
          </p>
          <Link
            href="/apply"
            className="btn-primary mt-8 text-base inline-flex"
          >
            Apply for Free Training <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
