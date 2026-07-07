"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Search,
  Download,
  LogOut,
  Users,
  UserCheck,
  CalendarClock,
  X,
  Phone,
  Mail,
} from "lucide-react";
import type { Application } from "@/lib/supabaseAdmin";

export default function DashboardView({
  applications,
}: {
  applications: Application[];
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Application | null>(null);

  const stats = useMemo(() => {
    const total = applications.length;
    const male = applications.filter((a) => a.gender === "Male").length;
    const female = applications.filter((a) => a.gender === "Female").length;
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const thisWeek = applications.filter(
      (a) => new Date(a.created_at).getTime() > weekAgo
    ).length;
    return { total, male, female, thisWeek };
  }, [applications]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return applications;
    return applications.filter((a) =>
      [
        a.first_name,
        a.surname,
        a.other_names,
        a.email,
        a.whatsapp_number,
        a.state_of_residence,
        a.state_of_origin,
        a.nin,
      ]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(q))
    );
  }, [applications, query]);

  async function logout() {
    await fetch("/api/dashboard/logout", { method: "POST" });
    window.location.reload();
  }

  function exportCsv() {
    if (applications.length === 0) return;
    const cols = Object.keys(applications[0]) as (keyof Application)[];
    const escape = (v: unknown) =>
      `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [
      cols.join(","),
      ...applications.map((a) => cols.map((c) => escape(a[c])).join(",")),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `applicants-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-navy">
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Eric Lazarus Ltd"
              width={38}
              height={38}
              className="rounded-md"
            />
            <div>
              <p className="text-white font-bold leading-tight">
                Applicants Dashboard
              </p>
              <p className="text-white/50 text-xs">
                Electrical Installation &amp; Maintenance Training
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 transition-colors"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={Users}
            label="Total Applicants"
            value={stats.total}
          />
          <StatCard icon={UserCheck} label="Male" value={stats.male} />
          <StatCard icon={UserCheck} label="Female" value={stats.female} />
          <StatCard
            icon={CalendarClock}
            label="Last 7 days"
            value={stats.thisWeek}
          />
        </div>

        {/* Controls */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, state, NIN…"
              className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange"
            />
          </div>
          <button
            onClick={exportCsv}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
          >
            <Download size={16} /> Export CSV
          </button>
        </div>

        {/* Table */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Contact</th>
                  <th className="px-4 py-3 font-semibold">Gender</th>
                  <th className="px-4 py-3 font-semibold">Residence</th>
                  <th className="px-4 py-3 font-semibold">Applied</th>
                  <th className="px-4 py-3 font-semibold"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelected(a)}
                  >
                    <td className="px-4 py-3">
                      <p className="font-semibold text-navy">
                        {a.first_name} {a.surname}
                      </p>
                      <p className="text-xs text-gray-500">{a.age_range}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-gray-700">{a.email}</p>
                      <p className="text-xs text-gray-500">
                        {a.whatsapp_number}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{a.gender}</td>
                    <td className="px-4 py-3 text-gray-700">
                      {a.state_of_residence}
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {new Date(a.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-orange text-sm font-medium">
                        View
                      </span>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-gray-400"
                    >
                      No applicants found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Detail drawer */}
      {selected && (
        <ApplicantDetail
          application={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange/10 text-orange">
          <Icon size={20} />
        </div>
        <div>
          <p className="text-2xl font-extrabold text-navy">{value}</p>
          <p className="text-xs text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="py-3 border-b border-gray-50">
      <p className="text-xs uppercase tracking-wide text-gray-400">{label}</p>
      <p className="mt-0.5 text-navy">{value || "—"}</p>
    </div>
  );
}

function ApplicantDetail({
  application: a,
  onClose,
}: {
  application: Application;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative h-full w-full max-w-lg overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-4">
          <h2 className="text-lg font-extrabold text-navy">
            {a.first_name} {a.surname}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-5">
          {a.photo_url && (
            <Image
              src={a.photo_url}
              alt="Passport"
              width={128}
              height={128}
              unoptimized
              className="mb-5 h-32 w-32 rounded-xl object-cover border border-gray-100"
            />
          )}

          <div className="flex flex-wrap gap-3 mb-4">
            <a
              href={`mailto:${a.email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs text-navy hover:bg-gray-200"
            >
              <Mail size={13} /> Email
            </a>
            <a
              href={`https://wa.me/${a.whatsapp_number.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs text-navy hover:bg-gray-200"
            >
              <Phone size={13} /> WhatsApp
            </a>
          </div>

          <Row label="Other Names" value={a.other_names} />
          <Row label="Email" value={a.email} />
          <Row label="Date of Birth" value={a.date_of_birth} />
          <Row label="Age Range" value={a.age_range} />
          <Row label="Gender" value={a.gender} />
          <Row label="NIN" value={a.nin} />
          <Row label="Marital Status" value={a.marital_status} />
          <Row label="WhatsApp Number" value={a.whatsapp_number} />
          <Row label="Education" value={a.education} />
          <Row label="State of Residence" value={a.state_of_residence} />
          <Row label="LGA of Residence" value={a.lga_of_residence} />
          <Row label="State of Origin" value={a.state_of_origin} />
          <Row label="LGA of Origin" value={a.lga_of_origin} />
          <Row label="Residential Address" value={a.residential_address} />
          <Row label="Proficiency" value={a.proficiency} />
          <Row label="Skill Frequency" value={a.skill_frequency} />
          <Row label="Reason for Selection" value={a.selection_reason} />
          <Row label="Guarantor Details" value={a.guarantor_details} />
          <Row label="Guarantor Phone" value={a.guarantor_phone} />
          <Row
            label="Guarantor Relationship"
            value={a.guarantor_relationship}
          />
          <Row label="Promised to dress decently" value={a.dress_decently} />
          <Row
            label="Submitted"
            value={new Date(a.created_at).toLocaleString()}
          />
        </div>
      </div>
    </div>
  );
}
