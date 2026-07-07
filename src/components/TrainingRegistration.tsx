"use client";

import { useState, FormEvent } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

const courses = [
  "Project Management",
  "Facility Management",
  "Procurement Management",
  "Computer Appreciation",
  "Web Design",
  "Cybersecurity",
  "Maintenance Management",
  "Digital Marketing",
];

export default function TrainingRegistration() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const { error } = await supabase.from("training_registrations").insert({
      full_name: formData.get("full_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      course: formData.get("course"),
      message: formData.get("message"),
    });

    if (error) {
      setStatus("error");
      setErrorMsg(error.message);
      return;
    }

    setStatus("success");
    form.reset();
  }

  return (
    <section id="training" className="py-24 bg-gray-50">
      <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="text-orange font-semibold text-sm uppercase tracking-wide">
            ICT Training
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">
            Register for a Training Program
          </h2>
          <p className="mt-5 text-gray-600 leading-relaxed max-w-md">
            Choose a course and reserve your spot. Our team will reach out to
            confirm schedule, fees and venue details.
          </p>
          <ul className="mt-8 space-y-3">
            {courses.map((c) => (
              <li key={c} className="flex items-center gap-3 text-gray-700">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white border border-gray-100 shadow-xl p-8">
          {status === "success" ? (
            <div className="flex flex-col items-center text-center py-10">
              <CheckCircle2 className="text-green-500" size={48} />
              <h3 className="mt-4 text-xl font-bold text-navy">
                Registration received!
              </h3>
              <p className="mt-2 text-gray-600">
                Thank you for registering. Our team will contact you shortly
                with next steps.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  name="full_name"
                  type="text"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                  placeholder="Jane Doe"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Email
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                    placeholder="jane@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Phone
                  </label>
                  <input
                    required
                    name="phone"
                    type="tel"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                    placeholder="+234..."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">
                  Course
                </label>
                <select
                  required
                  name="course"
                  defaultValue=""
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                >
                  <option value="" disabled>
                    Select a course
                  </option>
                  {courses.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">
                  Message (optional)
                </label>
                <textarea
                  name="message"
                  rows={3}
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                  placeholder="Tell us anything else we should know"
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full justify-center disabled:opacity-60"
              >
                {status === "loading" && (
                  <Loader2 className="animate-spin" size={18} />
                )}
                Submit Registration
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
