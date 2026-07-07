import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrainingLanding from "@/components/TrainingLanding";

export const metadata: Metadata = {
  title: "Free Electrical Training in Abuja | Eric Lazarus Ltd",
  description:
    "Free technical skills training in Abuja. Become a certified Electrical Installation & Maintenance Technician at our serene learning center in Jukwoyi, Abuja. Apply now — spaces are limited.",
};

export default function TrainingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <TrainingLanding />
      </main>
      <Footer />
    </>
  );
}
