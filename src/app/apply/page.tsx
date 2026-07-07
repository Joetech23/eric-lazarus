import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ApplicationForm from "@/components/ApplicationForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Apply for Free Electrical Training | Eric Lazarus Ltd",
  description:
    "Complete your application for the free Electrical Installation & Maintenance training in Jukwoyi, Abuja.",
};

export default function ApplyPage() {
  return (
    <>
      <header className="bg-navy">
        <div className="section-container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Eric Lazarus Ltd"
              width={40}
              height={40}
              className="rounded-md"
            />
            <span className="text-white font-bold text-lg">
              Eric Lazarus<span className="text-orange"> Ltd</span>
            </span>
          </Link>
          <Link
            href="/training"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-orange"
          >
            <ArrowLeft size={16} /> Back to Training
          </Link>
        </div>
      </header>

      <main className="flex-1 bg-gray-50 py-12 md:py-16">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <span className="text-orange font-semibold text-sm uppercase tracking-wide">
              Application Form
            </span>
            <h1 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">
              Electrical Installation &amp; Maintenance Training
            </h1>
            <p className="mt-3 text-gray-600">
              Free training in Jukwoyi, Abuja. It only takes a few minutes —
              your details are saved securely.
            </p>
          </div>
          <ApplicationForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
