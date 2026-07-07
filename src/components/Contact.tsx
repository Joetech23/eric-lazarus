"use client";

import { useState, FormEvent } from "react";
import { Loader2, CheckCircle2, Mail, Phone, MapPin } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Contact() {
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

    const { error } = await supabase.from("contact_messages").insert({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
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
    <section id="contact" className="py-24 bg-white">
      <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <span className="text-orange font-semibold text-sm uppercase tracking-wide">
            Contact Us
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">
            Let&apos;s discuss your project
          </h2>
          <p className="mt-5 text-gray-600 leading-relaxed max-w-md">
            Reach out for engineering consultation, ICT training enquiries or
            general questions — our team responds promptly.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange/10 text-orange">
                <Phone size={18} />
              </div>
              <div>
                <p className="font-semibold text-navy">Phone</p>
                <a
                  href="tel:+2348037802063"
                  className="text-gray-600 hover:text-orange"
                >
                  +234 803 780 2063
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange/10 text-orange">
                <Mail size={18} />
              </div>
              <div>
                <p className="font-semibold text-navy">Email</p>
                <a
                  href="mailto:info@ericlazarusltd.com"
                  className="text-gray-600 hover:text-orange"
                >
                  info@ericlazarusltd.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange/10 text-orange">
                <MapPin size={18} />
              </div>
              <div>
                <p className="font-semibold text-navy">Address</p>
                <p className="text-gray-600">
                  House 3, Plot 144 Adamu Agbedi Street, Jubilation Bethel
                  Estate, Lokogoma, Abuja, FCT, Nigeria
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-gray-50 border border-gray-100 shadow-xl p-8">
          {status === "success" ? (
            <div className="flex flex-col items-center text-center py-10">
              <CheckCircle2 className="text-green-500" size={48} />
              <h3 className="mt-4 text-xl font-bold text-navy">
                Message sent!
              </h3>
              <p className="mt-2 text-gray-600">
                Thanks for reaching out — we&apos;ll get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">
                  Name
                </label>
                <input
                  required
                  name="name"
                  type="text"
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                  placeholder="Your name"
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
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Phone
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                    placeholder="+234..."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
                  placeholder="How can we help?"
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
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
