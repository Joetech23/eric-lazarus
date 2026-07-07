"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Loader2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  User,
  IdCard,
  MapPin,
  Wrench,
  ShieldCheck,
  Upload,
  PartyPopper,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  NIGERIAN_STATES,
  AGE_RANGES,
  GENDERS,
  MARITAL_STATUSES,
  EDUCATION_LEVELS,
  PROFICIENCY_LEVELS,
  FREQUENCY_LEVELS,
  WHATSAPP_GROUP_URL,
} from "@/lib/applicationData";

type FormState = {
  first_name: string;
  surname: string;
  other_names: string;
  email: string;
  date_of_birth: string;
  age_range: string;
  gender: string;
  nin: string;
  marital_status: string;
  whatsapp_number: string;
  education: string;
  state_of_residence: string;
  state_of_origin: string;
  lga_of_origin: string;
  lga_of_residence: string;
  residential_address: string;
  proficiency: string;
  skill_frequency: string;
  selection_reason: string;
  guarantor_details: string;
  guarantor_phone: string;
  guarantor_relationship: string;
  dress_decently: string;
};

const initialState: FormState = {
  first_name: "",
  surname: "",
  other_names: "",
  email: "",
  date_of_birth: "",
  age_range: "",
  gender: "",
  nin: "",
  marital_status: "",
  whatsapp_number: "",
  education: "",
  state_of_residence: "",
  state_of_origin: "",
  lga_of_origin: "",
  lga_of_residence: "",
  residential_address: "",
  proficiency: "",
  skill_frequency: "",
  selection_reason: "",
  guarantor_details: "",
  guarantor_phone: "",
  guarantor_relationship: "",
  dress_decently: "",
};

const steps = [
  { title: "Personal", icon: User },
  { title: "Identity", icon: IdCard },
  { title: "Location", icon: MapPin },
  { title: "Skill", icon: Wrench },
  { title: "Guarantor", icon: ShieldCheck },
  { title: "Finish", icon: Upload },
];

// Fields that must be filled before advancing each step.
const requiredByStep: (keyof FormState)[][] = [
  ["first_name", "surname", "email", "date_of_birth", "age_range", "gender"],
  ["nin", "marital_status", "whatsapp_number", "education"],
  [
    "state_of_residence",
    "state_of_origin",
    "lga_of_origin",
    "lga_of_residence",
    "residential_address",
  ],
  ["proficiency", "skill_frequency", "selection_reason"],
  ["guarantor_details", "guarantor_phone", "guarantor_relationship"],
  ["dress_decently"],
];

export default function ApplicationForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialState);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  const isLastStep = step === steps.length - 1;

  function update(key: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  const stepComplete = useMemo(() => {
    const missing = requiredByStep[step].some((k) => !form[k].trim());
    if (missing) return false;
    if (isLastStep && !photo) return false;
    return true;
  }, [step, form, photo, isLastStep]);

  function next() {
    if (!stepComplete) {
      setTouched(true);
      return;
    }
    setTouched(false);
    setStep((s) => Math.min(s + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    setTouched(false);
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Photo must be smaller than 5MB.");
      return;
    }
    setError("");
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  }

  async function submit() {
    if (!stepComplete) {
      setTouched(true);
      return;
    }
    setStatus("loading");
    setError("");

    try {
      let photo_url: string | null = null;

      if (photo) {
        const ext = photo.name.split(".").pop();
        const path = `applications/${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("passport-photos")
          .upload(path, photo, { upsert: false });

        if (upErr) throw upErr;

        const { data } = supabase.storage
          .from("passport-photos")
          .getPublicUrl(path);
        photo_url = data.publicUrl;
      }

      const { error: insertErr } = await supabase
        .from("training_applications")
        .insert({ ...form, photo_url });

      if (insertErr) throw insertErr;

      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(message);
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-xl text-center rounded-3xl bg-white border border-gray-100 shadow-xl p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <PartyPopper className="text-green-600" size={32} />
        </div>
        <h2 className="mt-6 text-2xl font-extrabold text-navy">
          Application Submitted!
        </h2>
        <p className="mt-3 text-gray-600 leading-relaxed">
          Thank you, <span className="font-semibold">{form.first_name}</span>.
          Your application for the free Electrical Installation &amp; Maintenance
          training has been received. Join our WhatsApp group now to stay updated
          on selection and next steps.
        </p>
        <a
          href={WHATSAPP_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-8 w-full justify-center"
        >
          Join our WhatsApp Group <ArrowRight size={18} />
        </a>
        <Link
          href="/"
          className="mt-4 inline-block text-sm text-gray-500 hover:text-orange"
        >
          Back to homepage
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => {
            const active = i === step;
            const done = i < step;
            return (
              <div key={s.title} className="flex flex-1 flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
                    done
                      ? "bg-orange border-orange text-white"
                      : active
                      ? "bg-navy border-navy text-white"
                      : "bg-white border-gray-200 text-gray-400"
                  }`}
                >
                  {done ? <CheckCircle2 size={18} /> : <s.icon size={18} />}
                </div>
                <span
                  className={`mt-2 hidden sm:block text-xs font-medium ${
                    active ? "text-navy" : "text-gray-400"
                  }`}
                >
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 h-1.5 w-full rounded-full bg-gray-100">
          <div
            className="h-1.5 rounded-full bg-orange transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-gray-100 shadow-xl p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-navy">
          {step === 0 && "Personal Information"}
          {step === 1 && "Identity & Status"}
          {step === 2 && "Location Details"}
          {step === 3 && "Skill & Motivation"}
          {step === 4 && "Guarantor Details"}
          {step === 5 && "Declaration & Passport Photo"}
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Step {step + 1} of {steps.length}
        </p>

        <div className="mt-6 space-y-5">
          {step === 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="First Name" required>
                  <TextInput
                    value={form.first_name}
                    onChange={(v) => update("first_name", v)}
                    placeholder="First name"
                    invalid={touched && !form.first_name.trim()}
                  />
                </Field>
                <Field label="Surname" required>
                  <TextInput
                    value={form.surname}
                    onChange={(v) => update("surname", v)}
                    placeholder="Surname"
                    invalid={touched && !form.surname.trim()}
                  />
                </Field>
              </div>
              <Field label="Other Names">
                <TextInput
                  value={form.other_names}
                  onChange={(v) => update("other_names", v)}
                  placeholder="Other names (optional)"
                />
              </Field>
              <Field label="Email Address" required>
                <TextInput
                  type="email"
                  value={form.email}
                  onChange={(v) => update("email", v)}
                  placeholder="you@email.com"
                  invalid={touched && !form.email.trim()}
                />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Date of Birth" required>
                  <TextInput
                    type="date"
                    value={form.date_of_birth}
                    onChange={(v) => update("date_of_birth", v)}
                    invalid={touched && !form.date_of_birth.trim()}
                  />
                </Field>
                <Field label="Age Range" required>
                  <SelectInput
                    value={form.age_range}
                    onChange={(v) => update("age_range", v)}
                    options={AGE_RANGES}
                    placeholder="Select age range"
                    invalid={touched && !form.age_range.trim()}
                  />
                </Field>
              </div>
              <Field label="Gender" required>
                <SelectInput
                  value={form.gender}
                  onChange={(v) => update("gender", v)}
                  options={GENDERS}
                  placeholder="Select gender"
                  invalid={touched && !form.gender.trim()}
                />
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <Field label="NIN (National Identification Number)" required>
                <TextInput
                  value={form.nin}
                  onChange={(v) => update("nin", v)}
                  placeholder="11-digit NIN"
                  invalid={touched && !form.nin.trim()}
                />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Marital Status" required>
                  <SelectInput
                    value={form.marital_status}
                    onChange={(v) => update("marital_status", v)}
                    options={MARITAL_STATUSES}
                    placeholder="Select status"
                    invalid={touched && !form.marital_status.trim()}
                  />
                </Field>
                <Field label="WhatsApp Number" required>
                  <TextInput
                    type="tel"
                    value={form.whatsapp_number}
                    onChange={(v) => update("whatsapp_number", v)}
                    placeholder="+234..."
                    invalid={touched && !form.whatsapp_number.trim()}
                  />
                </Field>
              </div>
              <Field label="Highest Educational Qualification" required>
                <SelectInput
                  value={form.education}
                  onChange={(v) => update("education", v)}
                  options={EDUCATION_LEVELS}
                  placeholder="Select qualification"
                  invalid={touched && !form.education.trim()}
                />
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="State of Residence" required>
                  <SelectInput
                    value={form.state_of_residence}
                    onChange={(v) => update("state_of_residence", v)}
                    options={NIGERIAN_STATES}
                    placeholder="Where you live now"
                    invalid={touched && !form.state_of_residence.trim()}
                  />
                </Field>
                <Field label="State of Origin" required>
                  <SelectInput
                    value={form.state_of_origin}
                    onChange={(v) => update("state_of_origin", v)}
                    options={NIGERIAN_STATES}
                    placeholder="Your home state"
                    invalid={touched && !form.state_of_origin.trim()}
                  />
                </Field>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="LGA of Residence" required>
                  <TextInput
                    value={form.lga_of_residence}
                    onChange={(v) => update("lga_of_residence", v)}
                    placeholder="LGA where you live now"
                    invalid={touched && !form.lga_of_residence.trim()}
                  />
                </Field>
                <Field label="LGA of Origin" required>
                  <TextInput
                    value={form.lga_of_origin}
                    onChange={(v) => update("lga_of_origin", v)}
                    placeholder="Your home LGA"
                    invalid={touched && !form.lga_of_origin.trim()}
                  />
                </Field>
              </div>
              <Field label="Present Residential Address" required>
                <TextArea
                  value={form.residential_address}
                  onChange={(v) => update("residential_address", v)}
                  placeholder="Your full current address"
                  invalid={touched && !form.residential_address.trim()}
                />
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              <Field
                label="You are applying for Electrical Installation & Maintenance. How would you rate your proficiency in this trade?"
                required
              >
                <SelectInput
                  value={form.proficiency}
                  onChange={(v) => update("proficiency", v)}
                  options={PROFICIENCY_LEVELS}
                  placeholder="Rate your proficiency"
                  invalid={touched && !form.proficiency.trim()}
                />
              </Field>
              <Field
                label="How frequently do you apply this skill in your daily tasks?"
                required
              >
                <SelectInput
                  value={form.skill_frequency}
                  onChange={(v) => update("skill_frequency", v)}
                  options={FREQUENCY_LEVELS}
                  placeholder="Select frequency"
                  invalid={touched && !form.skill_frequency.trim()}
                />
              </Field>
              <Field
                label="Give reasons why you should be selected for this free training"
                required
              >
                <TextArea
                  value={form.selection_reason}
                  onChange={(v) => update("selection_reason", v)}
                  placeholder="Tell us why you deserve this opportunity"
                  rows={5}
                  invalid={touched && !form.selection_reason.trim()}
                />
              </Field>
            </>
          )}

          {step === 4 && (
            <>
              <Field
                label="Details of Guarantor (name, address and current GSM number)"
                required
              >
                <TextArea
                  value={form.guarantor_details}
                  onChange={(v) => update("guarantor_details", v)}
                  placeholder="Guarantor's full name, address and phone"
                  invalid={touched && !form.guarantor_details.trim()}
                />
              </Field>
              <Field label="Phone Number of Guarantor" required>
                <TextInput
                  type="tel"
                  value={form.guarantor_phone}
                  onChange={(v) => update("guarantor_phone", v)}
                  placeholder="+234..."
                  invalid={touched && !form.guarantor_phone.trim()}
                />
              </Field>
              <Field
                label="Relationship with Guarantor (e.g. Pastor, Imam — not brother or sister)"
                required
              >
                <TextInput
                  value={form.guarantor_relationship}
                  onChange={(v) => update("guarantor_relationship", v)}
                  placeholder="e.g. Pastor, Imam, Employer"
                  invalid={touched && !form.guarantor_relationship.trim()}
                />
                <p className="mt-1.5 text-xs text-gray-500">
                  Guarantors must be people of impeccable character or public
                  trust.
                </p>
              </Field>
            </>
          )}

          {step === 5 && (
            <>
              <div className="rounded-2xl bg-orange/5 border border-orange/20 p-5">
                <p className="text-sm text-navy leading-relaxed">
                  The training centre is in a serene environment with strong
                  abhorrence for indecent dressing. Do you promise to dress
                  decently while within the premises?
                </p>
                <div className="mt-4 flex gap-3">
                  {["Yes", "No"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => update("dress_decently", opt)}
                      className={`flex-1 rounded-xl border-2 px-4 py-3 font-semibold transition-colors ${
                        form.dress_decently === opt
                          ? "border-orange bg-orange text-white"
                          : "border-gray-200 bg-white text-gray-600 hover:border-orange"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {touched && !form.dress_decently && (
                  <p className="mt-2 text-xs text-red-600">
                    Please select an option.
                  </p>
                )}
              </div>

              <Field label="Upload your recent passport photo" required>
                <label
                  className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-8 cursor-pointer transition-colors ${
                    touched && !photo
                      ? "border-red-300 bg-red-50"
                      : "border-gray-200 hover:border-orange bg-gray-50"
                  }`}
                >
                  {photoPreview ? (
                    <Image
                      src={photoPreview}
                      alt="Passport preview"
                      width={96}
                      height={96}
                      unoptimized
                      className="h-24 w-24 rounded-lg object-cover"
                    />
                  ) : (
                    <Upload className="text-gray-400" size={28} />
                  )}
                  <span className="text-sm text-gray-600">
                    {photo ? photo.name : "Click to choose a photo (max 5MB)"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={onPhoto}
                  />
                </label>
              </Field>

              <p className="text-xs text-gray-500 leading-relaxed">
                You will be redirected to join our WhatsApp group immediately
                after submitting your application.
              </p>
            </>
          )}

          {error && (
            <p className="rounded-lg bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 hover:text-navy disabled:opacity-0 transition-colors"
          >
            <ArrowLeft size={16} /> Back
          </button>

          {isLastStep ? (
            <button
              type="button"
              onClick={submit}
              disabled={status === "loading"}
              className="btn-primary disabled:opacity-60"
            >
              {status === "loading" && (
                <Loader2 className="animate-spin" size={18} />
              )}
              Submit Application
            </button>
          ) : (
            <button type="button" onClick={next} className="btn-primary">
              Continue <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Small field primitives ---------- */

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy mb-1.5">
        {label} {required && <span className="text-orange">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border px-4 py-2.5 text-navy focus:outline-none focus:ring-2 focus:ring-orange transition-shadow";

function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  invalid,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  invalid?: boolean;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputBase} ${invalid ? "border-red-300 bg-red-50" : "border-gray-200"}`}
    />
  );
}

function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
  invalid,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  invalid?: boolean;
}) {
  return (
    <textarea
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputBase} ${invalid ? "border-red-300 bg-red-50" : "border-gray-200"}`}
    />
  );
}

function SelectInput({
  value,
  onChange,
  options,
  placeholder,
  invalid,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
  invalid?: boolean;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputBase} bg-white ${
        invalid ? "border-red-300 bg-red-50" : "border-gray-200"
      } ${!value ? "text-gray-400" : ""}`}
    >
      <option value="" disabled>
        {placeholder || "Select"}
      </option>
      {options.map((o) => (
        <option key={o} value={o} className="text-navy">
          {o}
        </option>
      ))}
    </select>
  );
}
