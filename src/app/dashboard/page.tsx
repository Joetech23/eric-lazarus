import type { Metadata } from "next";
import { isAuthed } from "@/lib/dashboardAuth";
import { supabaseAdmin, type Application } from "@/lib/supabaseAdmin";
import DashboardLogin from "@/components/DashboardLogin";
import DashboardView from "@/components/DashboardView";

export const metadata: Metadata = {
  title: "Applicants Dashboard | Eric Lazarus Ltd",
  robots: { index: false, follow: false },
};

// Always render fresh — never cache applicant data.
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  if (!(await isAuthed())) {
    return <DashboardLogin />;
  }

  let applications: Application[] = [];
  let loadError = "";

  try {
    const { data, error } = await supabaseAdmin
      .from("training_applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    applications = (data as Application[]) ?? [];
  } catch (err) {
    loadError =
      err instanceof Error ? err.message : "Unable to load applications.";
  }

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
        <div className="max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <h1 className="text-lg font-bold text-navy">
            Could not load applicants
          </h1>
          <p className="mt-2 text-sm text-gray-600">{loadError}</p>
          <p className="mt-4 text-xs text-gray-400">
            Make sure the Supabase credentials and the{" "}
            <code>training_applications</code> table are set up.
          </p>
        </div>
      </div>
    );
  }

  return <DashboardView applications={applications} />;
}
